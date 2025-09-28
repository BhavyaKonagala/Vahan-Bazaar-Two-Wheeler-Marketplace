import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    vehicleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    },
    addedAt: {
      type: Date,
      default: Date.now
    },
    // Store vehicle details at time of adding (for price consistency)
    vehicleSnapshot: {
      name: String,
      brand: String,
      price: Number,
      image: String
    }
  }],
  totalItems: {
    type: Number,
    default: 0
  },
  totalAmount: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'abandoned'],
    default: 'active'
  }
}, {
  timestamps: true
});

// Indexes
cartSchema.index({ userId: 1, status: 1 });
cartSchema.index({ 'items.vehicleId': 1 });

// Pre-save middleware to calculate totals
cartSchema.pre('save', function(next) {
  this.totalItems = this.items.reduce((total, item) => total + item.quantity, 0);
  this.totalAmount = this.items.reduce((total, item) => {
    const price = item.vehicleSnapshot?.price || 0;
    return total + (price * item.quantity);
  }, 0);
  next();
});

export default mongoose.model('Cart', cartSchema);