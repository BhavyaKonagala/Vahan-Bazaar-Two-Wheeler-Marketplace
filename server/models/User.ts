import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  phone: {
    type: String,
    trim: true
  },
  avatar: {
    type: String
  },
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String,
    country: {
      type: String,
      default: 'India'
    }
  },
  preferences: {
    fuelType: [{
      type: String,
      enum: ['petrol', 'electric', 'diesel', 'hybrid']
    }],
    category: [{
      type: String,
      enum: ['Bikes', 'Scooters', 'Electric', 'Used']
    }],
    priceRange: {
      min: Number,
      max: Number
    },
    brands: [String]
  },
  role: {
    type: String,
    enum: ['user', 'dealer', 'admin'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  }
}, {
  timestamps: true
});

// Indexes (email already has unique: true, no need for additional index)
userSchema.index({ role: 1, isActive: 1 });
userSchema.index({ phone: 1 });

export default mongoose.model('User', userSchema);