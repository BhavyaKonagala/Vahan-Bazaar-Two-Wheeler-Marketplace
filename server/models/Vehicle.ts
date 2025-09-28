import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  brand: {
    type: String,
    required: true,
    trim: true
  },
  model: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: Number,
    required: true
  },
  price: {
    type: String,
    required: true
  },
  originalPrice: {
    type: String
  },
  category: {
    type: String,
    required: true,
    enum: ['Bikes', 'Scooters', 'Electric', 'Used']
  },
  type: {
    type: String,
    required: true
  },
  fuelType: {
    type: String,
    required: true,
    enum: ['petrol', 'electric', 'diesel', 'hybrid']
  },
  engine: {
    type: String,
    required: true
  },
  mileage: {
    type: String,
    required: true
  },
  topSpeed: {
    type: Number
  },
  power: {
    type: String
  },
  torque: {
    type: String
  },
  transmission: {
    type: String
  },
  images: [{
    type: String,
    required: true
  }],
  features: [{
    type: String
  }],
  colors: [{
    type: String
  }],
  specifications: {
    type: Map,
    of: String
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  isPopular: {
    type: Boolean,
    default: false
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  dealerId: {
    type: String
  },
  rating: {
    type: String,
    default: '4.5'
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  location: {
    city: String,
    state: String,
    country: String
  },
  condition: {
    type: String,
    enum: ['new', 'used', 'certified'],
    default: 'new'
  }
}, {
  timestamps: true
});

// Indexes for better performance
vehicleSchema.index({ category: 1, fuelType: 1 });
vehicleSchema.index({ brand: 1, model: 1 });
vehicleSchema.index({ price: 1 });
vehicleSchema.index({ isAvailable: 1, isFeatured: 1, isPopular: 1 });

export default mongoose.model('Vehicle', vehicleSchema);