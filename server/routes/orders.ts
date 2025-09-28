import express, { Response } from 'express';
import Order from '../models/Order.js';
import Vehicle from '../models/Vehicle.js';
import Cart from '../models/Cart.js';
import { verifyToken, requireRole, AuthRequest } from '../middleware/auth.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Create order from cart
router.post('/', verifyToken, [
  body('shippingAddress.name').notEmpty().withMessage('Shipping name is required'),
  body('shippingAddress.phone').notEmpty().withMessage('Shipping phone is required'),
  body('shippingAddress.street').notEmpty().withMessage('Shipping address is required'),
  body('shippingAddress.city').notEmpty().withMessage('Shipping city is required'),
  body('shippingAddress.state').notEmpty().withMessage('Shipping state is required'),
  body('shippingAddress.zipCode').notEmpty().withMessage('Shipping zip code is required'),
  body('paymentMethod').isIn(['card', 'bank_transfer', 'cash', 'emi', 'wallet']).withMessage('Invalid payment method')
], async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: 'Validation failed', details: errors.array() });
    }

    const { shippingAddress, billingAddress, paymentMethod, dealerId, notes } = req.body;
    const userId = req.user._id;

    // Get user's cart
    const cart = await Cart.findOne({ userId }).populate('items.vehicleId');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Calculate total amount
    let totalAmount = 0;
    const orderItems = cart.items.map(item => {
      const vehicle = item.vehicleId as any; // Type assertion for populated vehicle
      const itemTotal = vehicle.price * item.quantity;
      totalAmount += itemTotal;
      return {
        vehicleId: vehicle._id,
        quantity: item.quantity,
        price: vehicle.price,
        specifications: vehicle.specifications || {}
      };
    });

    // Create order
    const order = new Order({
      userId,
      items: orderItems,
      totalAmount,
      paymentMethod,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      dealerId,
      notes,
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
    });

    await order.save();

    // Clear cart after successful order
    await Cart.findOneAndUpdate(
      { userId },
      { $set: { items: [] } }
    );

    // Populate order details
    await order.populate([
      { path: 'items.vehicleId', select: 'name brand model images price' },
      { path: 'userId', select: 'name email phone' },
      { path: 'dealerId', select: 'name email phone' }
    ]);

    res.status(201).json({ order });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get user orders
router.get('/my-orders', verifyToken, async (req: AuthRequest, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const userId = req.user._id;

    const filter: any = { userId };
    if (status) filter.status = status;

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const orders = await Order.find(filter)
      .populate('items.vehicleId', 'name brand model images price')
      .populate('dealerId', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Order.countDocuments(filter);

    res.json({
      orders,
      pagination: {
        currentPage: pageNum,
        totalItems: total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get single order
router.get('/:orderId', verifyToken, async (req: AuthRequest, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user._id;

    const order = await Order.findOne({ _id: orderId, userId })
      .populate('items.vehicleId', 'name brand model images price specifications')
      .populate('userId', 'name email phone')
      .populate('dealerId', 'name email phone address');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Update order status (Admin/Dealer only)
router.patch('/:orderId/status', verifyToken, requireRole(['admin', 'dealer']), async (req: AuthRequest, res) => {
  try {
    const { orderId } = req.params;
    const { status, trackingNumber, notes } = req.body;

    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const updateData: any = { status };
    if (trackingNumber) updateData.trackingNumber = trackingNumber;
    if (notes) updateData.notes = notes;
    if (status === 'delivered') updateData.actualDelivery = new Date();

    const order = await Order.findByIdAndUpdate(orderId, updateData, { new: true })
      .populate('items.vehicleId', 'name brand model')
      .populate('userId', 'name email phone');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

// Cancel order
router.patch('/:orderId/cancel', verifyToken, async (req: AuthRequest, res) => {
  try {
    const { orderId } = req.params;
    const { reason } = req.body;
    const userId = req.user._id;

    const order = await Order.findOne({ _id: orderId, userId });
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (!['pending', 'confirmed'].includes(order.status)) {
      return res.status(400).json({ error: 'Order cannot be cancelled at this stage' });
    }

    order.status = 'cancelled';
    order.cancellationReason = reason;
    await order.save();

    res.json({ message: 'Order cancelled successfully', order });
  } catch (error) {
    console.error('Error cancelling order:', error);
    res.status(500).json({ error: 'Failed to cancel order' });
  }
});

// Get all orders (Admin/Dealer)
router.get('/', verifyToken, requireRole(['admin', 'dealer']), async (req: AuthRequest, res) => {
  try {
    const { status, dealerId, page = 1, limit = 10, startDate, endDate } = req.query;

    const filter: any = {};
    if (status) filter.status = status;
    if (dealerId) filter.dealerId = dealerId;
    if (req.user.role === 'dealer') filter.dealerId = req.user._id;

    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate as string);
      if (endDate) filter.createdAt.$lte = new Date(endDate as string);
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const orders = await Order.find(filter)
      .populate('items.vehicleId', 'name brand model images price')
      .populate('userId', 'name email phone')
      .populate('dealerId', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Order.countDocuments(filter);

    res.json({
      orders,
      pagination: {
        currentPage: pageNum,
        totalItems: total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

export default router;