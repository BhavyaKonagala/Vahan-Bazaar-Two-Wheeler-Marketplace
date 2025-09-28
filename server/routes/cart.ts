import express from 'express';
import Cart from '../models/Cart';
import Vehicle from '../models/Vehicle';

const router = express.Router();

// Get user's cart
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const cart = await Cart.findOne({ userId, status: 'active' })
      .populate('items.vehicleId', 'name brand price images category fuelType')
      .exec();

    if (!cart) {
      return res.json({ items: [], totalItems: 0, totalAmount: 0 });
    }

    res.json(cart);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// Add vehicle to cart
router.post('/:userId/add', async (req, res) => {
  try {
    const { userId } = req.params;
    const { vehicleId, quantity = 1 } = req.body;

    if (!vehicleId) {
      return res.status(400).json({ error: 'Vehicle ID is required' });
    }

    // Get vehicle details for snapshot
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    let cart = await Cart.findOne({ userId, status: 'active' });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    // Check if vehicle already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.vehicleId.toString() === vehicleId
    );

    if (existingItemIndex !== -1) {
      // Update quantity if vehicle already exists
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item to cart
      cart.items.push({
        vehicleId,
        quantity,
        vehicleSnapshot: {
          name: vehicle.name,
          brand: vehicle.brand,
          price: vehicle.price,
          image: vehicle.images[0] || ''
        }
      });
    }

    await cart.save();

    // Populate the vehicle data
    await cart.populate('items.vehicleId', 'name brand price images category fuelType');

    res.json(cart);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

// Update item quantity in cart
router.put('/:userId/update/:vehicleId', async (req, res) => {
  try {
    const { userId, vehicleId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ error: 'Valid quantity is required' });
    }

    const cart = await Cart.findOne({ userId, status: 'active' });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(
      item => item.vehicleId.toString() === vehicleId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    cart.items[itemIndex].quantity = quantity;
    await cart.save();

    // Populate the vehicle data
    await cart.populate('items.vehicleId', 'name brand price images category fuelType');

    res.json(cart);
  } catch (error) {
    console.error('Error updating cart item:', error);
    res.status(500).json({ error: 'Failed to update cart item' });
  }
});

// Remove item from cart
router.delete('/:userId/remove/:vehicleId', async (req, res) => {
  try {
    const { userId, vehicleId } = req.params;

    const cart = await Cart.findOne({ userId, status: 'active' });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(
      item => item.vehicleId.toString() === vehicleId
    );

    if (itemIndex !== -1) {
      cart.items.splice(itemIndex, 1);
      await cart.save();
    }

    // Populate the remaining items
    await cart.populate('items.vehicleId', 'name brand price images category fuelType');

    res.json(cart);
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Failed to remove from cart' });
  }
});

// Clear entire cart
router.delete('/:userId/clear', async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ userId, status: 'active' });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items.splice(0, cart.items.length);
    await cart.save();

    res.json({ message: 'Cart cleared successfully', cart });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});

// Get cart summary (items count and total)
router.get('/:userId/summary', async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ userId, status: 'active' });

    if (!cart) {
      return res.json({ totalItems: 0, totalAmount: 0 });
    }

    res.json({
      totalItems: cart.totalItems,
      totalAmount: cart.totalAmount,
      itemsCount: cart.items.length
    });
  } catch (error) {
    console.error('Error fetching cart summary:', error);
    res.status(500).json({ error: 'Failed to fetch cart summary' });
  }
});

export default router;