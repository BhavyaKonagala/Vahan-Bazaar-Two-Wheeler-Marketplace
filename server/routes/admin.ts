import express from 'express';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Vehicle from '../models/Vehicle.js';
import Order from '../models/Order.js';
import Review from '../models/Review.js';
import TestRide from '../models/TestRide.js';
import { verifyToken, requireRole, AuthRequest } from '../middleware/auth.js';

const router = express.Router();

// Dashboard statistics
router.get('/stats', verifyToken, requireRole(['admin']), async (req: AuthRequest, res: express.Response) => {
  try {
    const [
      totalUsers,
      totalVehicles,
      totalOrders,
      totalReviews,
      totalTestRides,
      recentUsers,
      recentOrders,
      pendingReviews,
      upcomingTestRides
    ] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Vehicle.countDocuments(),
      Order.countDocuments(),
      Review.countDocuments(),
      TestRide.countDocuments(),
      User.find({ role: 'user' }).sort({ createdAt: -1 }).limit(5).select('name email createdAt'),
      Order.find().sort({ createdAt: -1 }).limit(5).populate('userId', 'name').populate('items.vehicleId', 'name'),
      Review.countDocuments({ status: 'pending' }),
      TestRide.find({ 
        preferredDate: { $gte: new Date() },
        status: 'confirmed'
      }).countDocuments()
    ]);

    // Monthly orders chart data
    const monthlyOrders = await Order.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(new Date().getFullYear(), new Date().getMonth() - 11, 1)
          }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 },
          revenue: { $sum: '$totalAmount' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Category-wise vehicle distribution
    const vehiclesByCategory = await Vehicle.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    // Order status distribution
    const ordersByStatus = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.json({
      summary: {
        totalUsers,
        totalVehicles,
        totalOrders,
        totalReviews,
        totalTestRides,
        pendingReviews,
        upcomingTestRides
      },
      charts: {
        monthlyOrders,
        vehiclesByCategory,
        ordersByStatus
      },
      recent: {
        users: recentUsers,
        orders: recentOrders
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard statistics' });
  }
});

// User management
router.get('/users', verifyToken, requireRole(['admin']), async (req: AuthRequest, res: express.Response) => {
  try {
    const { page = 1, limit = 10, role, status, search } = req.query;

    const filter: any = {};
    if (role) filter.role = role;
    if (status === 'active') filter.isActive = true;
    if (status === 'inactive') filter.isActive = false;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await User.countDocuments(filter);

    res.json({
      users,
      pagination: {
        currentPage: pageNum,
        totalItems: total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Update user status/role
router.patch('/users/:userId', verifyToken, requireRole(['admin']), async (req: AuthRequest, res: express.Response) => {
  try {
    const { userId } = req.params;
    const { isActive, role } = req.body;

    const updateData: any = {};
    if (typeof isActive === 'boolean') updateData.isActive = isActive;
    if (role && ['user', 'dealer', 'admin'].includes(role)) updateData.role = role;

    const user = await User.findByIdAndUpdate(userId, updateData, { new: true }).select('-password');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Vehicle management
router.get('/vehicles', verifyToken, requireRole(['admin']), async (req: AuthRequest, res: express.Response) => {
  try {
    const { page = 1, limit = 10, category, status, search } = req.query;

    const filter: any = {};
    if (category) filter.category = category;
    if (status === 'active') filter.isActive = true;
    if (status === 'inactive') filter.isActive = false;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const vehicles = await Vehicle.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Vehicle.countDocuments(filter);

    res.json({
      vehicles,
      pagination: {
        currentPage: pageNum,
        totalItems: total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    res.status(500).json({ error: 'Failed to fetch vehicles' });
  }
});

// Update vehicle status
router.patch('/vehicles/:vehicleId', verifyToken, requireRole(['admin']), async (req: AuthRequest, res: express.Response) => {
  try {
    const { vehicleId } = req.params;
    const { isActive, featured } = req.body;

    const updateData: any = {};
    if (typeof isActive === 'boolean') updateData.isActive = isActive;
    if (typeof featured === 'boolean') updateData.featured = featured;

    const vehicle = await Vehicle.findByIdAndUpdate(vehicleId, updateData, { new: true });
    
    if (!vehicle) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    res.json({ vehicle });
  } catch (error) {
    console.error('Error updating vehicle:', error);
    res.status(500).json({ error: 'Failed to update vehicle' });
  }
});

// Sales analytics
router.get('/analytics/sales', verifyToken, requireRole(['admin']), async (req: AuthRequest, res: express.Response) => {
  try {
    const { period = '12months' } = req.query;

    let matchStage: any = {};
    const now = new Date();

    switch (period) {
      case '7days':
        matchStage.createdAt = { $gte: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) };
        break;
      case '30days':
        matchStage.createdAt = { $gte: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000) };
        break;
      case '12months':
        matchStage.createdAt = { $gte: new Date(now.getFullYear() - 1, now.getMonth(), 1) };
        break;
    }

    const [salesData, topVehicles, topDealers] = await Promise.all([
      Order.aggregate([
        { $match: { ...matchStage, status: { $ne: 'cancelled' } } },
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
              day: period === '7days' ? { $dayOfMonth: '$createdAt' } : undefined
            },
            orders: { $sum: 1 },
            revenue: { $sum: '$totalAmount' }
          }
        },
        { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
      ]),

      Order.aggregate([
        { $match: { ...matchStage, status: { $ne: 'cancelled' } } },
        { $unwind: '$items' },
        { $lookup: { from: 'vehicles', localField: 'items.vehicleId', foreignField: '_id', as: 'vehicle' } },
        { $unwind: '$vehicle' },
        {
          $group: {
            _id: '$items.vehicleId',
            name: { $first: '$vehicle.name' },
            brand: { $first: '$vehicle.brand' },
            model: { $first: '$vehicle.model' },
            totalSold: { $sum: '$items.quantity' },
            totalRevenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } }
          }
        },
        { $sort: { totalSold: -1 } },
        { $limit: 10 }
      ]),

      Order.aggregate([
        { $match: { ...matchStage, status: { $ne: 'cancelled' }, dealerId: { $exists: true } } },
        { $lookup: { from: 'users', localField: 'dealerId', foreignField: '_id', as: 'dealer' } },
        { $unwind: '$dealer' },
        {
          $group: {
            _id: '$dealerId',
            name: { $first: '$dealer.name' },
            email: { $first: '$dealer.email' },
            totalOrders: { $sum: 1 },
            totalRevenue: { $sum: '$totalAmount' }
          }
        },
        { $sort: { totalRevenue: -1 } },
        { $limit: 10 }
      ])
    ]);

    res.json({
      salesData,
      topVehicles,
      topDealers
    });
  } catch (error) {
    console.error('Error fetching sales analytics:', error);
    res.status(500).json({ error: 'Failed to fetch sales analytics' });
  }
});

export default router;