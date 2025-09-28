import express from 'express';
import Wishlist from '../models/Wishlist';

const router = express.Router();

// Get user's wishlist
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const wishlist = await Wishlist.findOne({ userId })
      .populate('vehicles.vehicleId', 'name brand price images category fuelType')
      .exec();

    if (!wishlist) {
      return res.json({ vehicles: [] });
    }

    res.json(wishlist);
  } catch (error) {
    console.error('Error fetching wishlist:', error);
    res.status(500).json({ error: 'Failed to fetch wishlist' });
  }
});

// Add vehicle to wishlist
router.post('/:userId/add', async (req, res) => {
  try {
    const { userId } = req.params;
    const { vehicleId } = req.body;

    if (!vehicleId) {
      return res.status(400).json({ error: 'Vehicle ID is required' });
    }

    let wishlist = await Wishlist.findOne({ userId });

    if (!wishlist) {
      wishlist = new Wishlist({ userId, vehicles: [] });
    }

    // Check if vehicle already exists in wishlist
    const existingVehicle = wishlist.vehicles.find(
      item => item.vehicleId.toString() === vehicleId
    );

    if (existingVehicle) {
      return res.status(400).json({ error: 'Vehicle already in wishlist' });
    }

    // Add vehicle to wishlist
    wishlist.vehicles.push({ vehicleId });
    await wishlist.save();

    // Populate the new vehicle data
    await wishlist.populate('vehicles.vehicleId', 'name brand price images category fuelType');

    res.json(wishlist);
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    res.status(500).json({ error: 'Failed to add to wishlist' });
  }
});

// Remove vehicle from wishlist
router.delete('/:userId/remove/:vehicleId', async (req, res) => {
  try {
    const { userId, vehicleId } = req.params;

    const wishlist = await Wishlist.findOne({ userId });

    if (!wishlist) {
      return res.status(404).json({ error: 'Wishlist not found' });
    }

    // Remove vehicle from wishlist
    const vehicleIndex = wishlist.vehicles.findIndex(
      item => item.vehicleId.toString() === vehicleId
    );
    
    if (vehicleIndex !== -1) {
      wishlist.vehicles.splice(vehicleIndex, 1);
    }

    await wishlist.save();

    // Populate the remaining vehicles
    await wishlist.populate('vehicles.vehicleId', 'name brand price images category fuelType');

    res.json(wishlist);
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    res.status(500).json({ error: 'Failed to remove from wishlist' });
  }
});

// Clear entire wishlist
router.delete('/:userId/clear', async (req, res) => {
  try {
    const { userId } = req.params;

    const wishlist = await Wishlist.findOne({ userId });

    if (!wishlist) {
      return res.status(404).json({ error: 'Wishlist not found' });
    }

    wishlist.vehicles.splice(0, wishlist.vehicles.length);
    await wishlist.save();

    res.json({ message: 'Wishlist cleared successfully', wishlist });
  } catch (error) {
    console.error('Error clearing wishlist:', error);
    res.status(500).json({ error: 'Failed to clear wishlist' });
  }
});

// Check if vehicle is in wishlist
router.get('/:userId/check/:vehicleId', async (req, res) => {
  try {
    const { userId, vehicleId } = req.params;

    const wishlist = await Wishlist.findOne({ userId });

    if (!wishlist) {
      return res.json({ inWishlist: false });
    }

    const inWishlist = wishlist.vehicles.some(
      item => item.vehicleId.toString() === vehicleId
    );

    res.json({ inWishlist });
  } catch (error) {
    console.error('Error checking wishlist status:', error);
    res.status(500).json({ error: 'Failed to check wishlist status' });
  }
});

export default router;