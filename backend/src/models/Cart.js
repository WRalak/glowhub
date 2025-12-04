const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Quantity cannot be less than 1'],
      default: 1
    },
    price: {
      type: Number,
      required: true
    },
    selected: {
      type: Boolean,
      default: true
    }
  }],
  coupon: {
    code: String,
    discount: Number
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Calculate total
cartSchema.virtual('totalItems').get(function() {
  return this.items.reduce((total, item) => total + item.quantity, 0);
});

cartSchema.virtual('subtotal').get(function() {
  return this.items.reduce((total, item) => {
    if (item.selected) {
      return total + (item.price * item.quantity);
    }
    return total;
  }, 0);
});

cartSchema.virtual('total').get(function() {
  const subtotal = this.subtotal;
  const discount = this.coupon?.discount || 0;
  return subtotal - discount;
});

module.exports = mongoose.model('Cart', cartSchema);