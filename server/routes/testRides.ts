import express from 'express';
import TestRide from '../models/TestRide';

const router = express.Router();

// Get all test rides for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { status, page = 1, limit = 10 } = req.query;

    const filter: any = { userId };
    if (status) filter.status = status;

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const testRides = await TestRide.find(filter)
      .populate('vehicleId', 'name brand model images category')
      .populate('dealerId', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await TestRide.countDocuments(filter);

    res.json({
      testRides,
      pagination: {
        currentPage: pageNum,
        totalItems: total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching test rides:', error);
    res.status(500).json({ error: 'Failed to fetch test rides' });
  }
});

// Get all test rides for a dealer
router.get('/dealer/:dealerId', async (req, res) => {
  try {
    const { dealerId } = req.params;
    const { status, date, page = 1, limit = 10 } = req.query;

    const filter: any = { dealerId };
    if (status) filter.status = status;
    if (date) {
      const startDate = new Date(date as string);
      const endDate = new Date(startDate);
      endDate.setDate(startDate.getDate() + 1);
      filter.preferredDate = { $gte: startDate, $lt: endDate };
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const testRides = await TestRide.find(filter)
      .populate('vehicleId', 'name brand model images category')
      .populate('userId', 'name email phone')
      .sort({ preferredDate: 1, preferredTime: 1 })
      .skip(skip)
      .limit(limitNum);

    const total = await TestRide.countDocuments(filter);

    res.json({
      testRides,
      pagination: {
        currentPage: pageNum,
        totalItems: total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching dealer test rides:', error);
    res.status(500).json({ error: 'Failed to fetch test rides' });
  }
});

// Book a test ride
router.post('/', async (req, res) => {
  try {
    const {
      userId,
      vehicleId,
      dealerId,
      customerInfo,
      preferredDate,
      preferredTime,
      location,
      notes
    } = req.body;

    // Validate required fields
    if (!userId || !vehicleId || !dealerId || !customerInfo || !preferredDate || !preferredTime || !location) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    // Check if the preferred date is in the future
    const bookingDate = new Date(preferredDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (bookingDate < today) {
      return res.status(400).json({ error: 'Test ride date must be in the future' });
    }

    // Check for existing booking at the same time slot
    const existingBooking = await TestRide.findOne({
      dealerId,
      preferredDate: bookingDate,
      preferredTime,
      status: { $in: ['pending', 'confirmed'] }
    });

    if (existingBooking) {
      return res.status(400).json({ error: 'This time slot is already booked' });
    }

    const testRide = new TestRide({
      userId,
      vehicleId,
      dealerId,
      customerInfo,
      preferredDate: bookingDate,
      preferredTime,
      location,
      notes
    });

    await testRide.save();

    // Populate the test ride data
    await testRide.populate('vehicleId', 'name brand model images category');
    await testRide.populate('dealerId', 'name email phone');

    res.status(201).json(testRide);
  } catch (error) {
    console.error('Error booking test ride:', error);
    res.status(500).json({ error: 'Failed to book test ride' });
  }
});

// Update test ride status (for dealers)
router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, confirmedBy, actualDate, actualTime } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const updateData: any = { status };

    if (status === 'confirmed' && confirmedBy) {
      updateData.confirmationDetails = {
        confirmedBy,
        confirmedAt: new Date(),
        actualDate: actualDate || undefined,
        actualTime: actualTime || undefined
      };
    }

    const testRide = await TestRide.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    )
      .populate('vehicleId', 'name brand model images category')
      .populate('userId', 'name email phone');

    if (!testRide) {
      return res.status(404).json({ error: 'Test ride not found' });
    }

    res.json(testRide);
  } catch (error) {
    console.error('Error updating test ride status:', error);
    res.status(500).json({ error: 'Failed to update test ride status' });
  }
});

// Submit feedback for completed test ride
router.put('/:id/feedback', async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, review } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Valid rating (1-5) is required' });
    }

    const testRide = await TestRide.findById(id);

    if (!testRide) {
      return res.status(404).json({ error: 'Test ride not found' });
    }

    if (testRide.status !== 'completed') {
      return res.status(400).json({ error: 'Feedback can only be submitted for completed test rides' });
    }

    testRide.feedback = {
      rating,
      review,
      submittedAt: new Date()
    };

    await testRide.save();

    res.json(testRide);
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
});

// Get available time slots for a date and dealer
router.get('/availability/:dealerId/:date', async (req, res) => {
  try {
    const { dealerId, date } = req.params;
    
    const bookingDate = new Date(date);
    const startOfDay = new Date(bookingDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(bookingDate);
    endOfDay.setHours(23, 59, 59, 999);

    // Get all booked slots for the date
    const bookedSlots = await TestRide.find({
      dealerId,
      preferredDate: { $gte: startOfDay, $lte: endOfDay },
      status: { $in: ['pending', 'confirmed'] }
    }).select('preferredTime');

    const bookedTimes = bookedSlots.map(slot => slot.preferredTime);

    // Available time slots
    const allSlots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] as const;
    const availableSlots = allSlots.filter(slot => !bookedTimes.includes(slot));

    res.json({
      date,
      availableSlots,
      bookedSlots: bookedTimes
    });
  } catch (error) {
    console.error('Error checking availability:', error);
    res.status(500).json({ error: 'Failed to check availability' });
  }
});

export default router;