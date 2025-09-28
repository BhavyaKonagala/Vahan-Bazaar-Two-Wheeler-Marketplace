import express from 'express';
import Review from '../models/Review.js';
import Vehicle from '../models/Vehicle.js';
import Order from '../models/Order.js';
import { verifyToken, requireRole, AuthRequest } from '../middleware/auth.js';
import { uploadDocuments } from '../middleware/upload.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Create review
router.post('/', verifyToken, uploadDocuments, [
  body('vehicleId').isMongoId().withMessage('Invalid vehicle ID'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('title').trim().isLength({ min: 5, max: 100 }).withMessage('Title must be between 5 and 100 characters'),
  body('comment').trim().isLength({ min: 10, max: 1000 }).withMessage('Comment must be between 10 and 1000 characters')
], async (req: AuthRequest, res: express.Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: 'Validation failed', details: errors.array() });
    }

    const { vehicleId, rating, title, comment, pros, cons, orderId } = req.body;
    const userId = req.user._id;

    // Check if vehicle exists
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    // Check if user already reviewed this vehicle
    const existingReview = await Review.findOne({ userId, vehicleId });
    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this vehicle' });
    }

    // Check if user purchased this vehicle (if orderId provided)
    let isVerifiedPurchase = false;
    if (orderId) {
      const order = await Order.findOne({
        _id: orderId,
        userId,
        'items.vehicleId': vehicleId,
        status: 'delivered'
      });
      isVerifiedPurchase = !!order;
    }

    // Handle uploaded images
    const images = req.files ? (req.files as Express.Multer.File[]).map(file => file.path) : [];

    const review = new Review({
      userId,
      vehicleId,
      orderId,
      rating,
      title,
      comment,
      pros: pros ? (Array.isArray(pros) ? pros : [pros]) : [],
      cons: cons ? (Array.isArray(cons) ? cons : [cons]) : [],
      images,
      isVerifiedPurchase
    });

    await review.save();
    await review.populate('userId', 'name avatar');

    // Update vehicle average rating
    const reviews = await Review.find({ vehicleId, status: 'approved' });
    const avgRating = reviews.reduce((sum, rev) => sum + rev.rating, 0) / reviews.length;
    await Vehicle.findByIdAndUpdate(vehicleId, {
      avgRating: Math.round(avgRating * 10) / 10,
      reviewCount: reviews.length
    });

    res.status(201).json({ review });
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
});

// Get reviews for a vehicle
router.get('/vehicle/:vehicleId', async (req: express.Request, res: express.Response) => {
  try {
    const { vehicleId } = req.params;
    const { page = 1, limit = 10, sort = 'recent', rating } = req.query;

    const filter: any = { vehicleId, status: 'approved' };
    if (rating) filter.rating = parseInt(rating as string);

    let sortOption: any = { createdAt: -1 };
    if (sort === 'helpful') sortOption = { helpfulVotes: -1, createdAt: -1 };
    if (sort === 'rating_high') sortOption = { rating: -1, createdAt: -1 };
    if (sort === 'rating_low') sortOption = { rating: 1, createdAt: -1 };

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const reviews = await Review.find(filter)
      .populate('userId', 'name avatar')
      .populate('response.respondedBy', 'name role')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    const total = await Review.countDocuments(filter);

    // Get rating distribution
    const ratingStats = await Review.aggregate([
      { $match: { vehicleId: vehicleId, status: 'approved' } },
      { $group: { _id: '$rating', count: { $sum: 1 } } },
      { $sort: { _id: -1 } }
    ]);

    res.json({
      reviews,
      ratingStats,
      pagination: {
        currentPage: pageNum,
        totalItems: total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Get user's reviews
router.get('/my-reviews', verifyToken, async (req: AuthRequest, res: express.Response) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const userId = req.user._id;

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const reviews = await Review.find({ userId })
      .populate('vehicleId', 'name brand model images')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Review.countDocuments({ userId });

    res.json({
      reviews,
      pagination: {
        currentPage: pageNum,
        totalItems: total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Mark review as helpful
router.post('/:reviewId/helpful', verifyToken, async (req: AuthRequest, res: express.Response) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findByIdAndUpdate(
      reviewId,
      { $inc: { helpfulVotes: 1 } },
      { new: true }
    ).populate('userId', 'name avatar');

    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    res.json({ review });
  } catch (error) {
    console.error('Error marking review as helpful:', error);
    res.status(500).json({ error: 'Failed to mark review as helpful' });
  }
});

// Report review
router.post('/:reviewId/report', verifyToken, async (req: AuthRequest, res: express.Response) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findByIdAndUpdate(
      reviewId,
      { $inc: { reportCount: 1 } },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    res.json({ message: 'Review reported successfully' });
  } catch (error) {
    console.error('Error reporting review:', error);
    res.status(500).json({ error: 'Failed to report review' });
  }
});

// Admin: Get all reviews for moderation
router.get('/admin/pending', verifyToken, requireRole(['admin']), async (req: AuthRequest, res: express.Response) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const reviews = await Review.find({ status: 'pending' })
      .populate('userId', 'name email avatar')
      .populate('vehicleId', 'name brand model')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Review.countDocuments({ status: 'pending' });

    res.json({
      reviews,
      pagination: {
        currentPage: pageNum,
        totalItems: total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching pending reviews:', error);
    res.status(500).json({ error: 'Failed to fetch pending reviews' });
  }
});

// Admin: Moderate review
router.patch('/:reviewId/moderate', verifyToken, requireRole(['admin']), [
  body('status').isIn(['approved', 'rejected']).withMessage('Status must be approved or rejected')
], async (req: AuthRequest, res: express.Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: 'Validation failed', details: errors.array() });
    }

    const { reviewId } = req.params;
    const { status, moderationNotes } = req.body;

    const review = await Review.findByIdAndUpdate(
      reviewId,
      { status, moderationNotes },
      { new: true }
    ).populate('userId', 'name email')
      .populate('vehicleId', 'name brand model');

    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    // Update vehicle rating if approved
    if (status === 'approved') {
      const reviews = await Review.find({ vehicleId: review.vehicleId, status: 'approved' });
      const avgRating = reviews.reduce((sum, rev) => sum + rev.rating, 0) / reviews.length;
      await Vehicle.findByIdAndUpdate(review.vehicleId, {
        avgRating: Math.round(avgRating * 10) / 10,
        reviewCount: reviews.length
      });
    }

    res.json({ review });
  } catch (error) {
    console.error('Error moderating review:', error);
    res.status(500).json({ error: 'Failed to moderate review' });
  }
});

// Dealer: Respond to review
router.post('/:reviewId/respond', verifyToken, requireRole(['dealer', 'admin']), [
  body('message').trim().isLength({ min: 10, max: 500 }).withMessage('Response must be between 10 and 500 characters')
], async (req: AuthRequest, res: express.Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: 'Validation failed', details: errors.array() });
    }

    const { reviewId } = req.params;
    const { message } = req.body;

    const review = await Review.findByIdAndUpdate(
      reviewId,
      {
        response: {
          message,
          respondedBy: req.user._id,
          respondedAt: new Date()
        }
      },
      { new: true }
    ).populate('userId', 'name avatar')
      .populate('response.respondedBy', 'name role');

    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    res.json({ review });
  } catch (error) {
    console.error('Error responding to review:', error);
    res.status(500).json({ error: 'Failed to respond to review' });
  }
});

export default router;