import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
            quantity: {
                type: Number,
                default: 1,
            },
            price: {
                type: Number,
            },
        },
    ],
    address: {
        fullName: {
            type: String,
        },
        phone: {
            type: String,
        },
        addressLine: {
            type: String,
        },
        city: {
            type: String,
        },
        state: {
            type: String,
        },
        pinCode: {
            type: String,
        },
    },
    totalAmount: {
        type: Number,
    },
    paymentMethod: {
        type: String,
        default: 'COD'
    },
    status: {
        type: String,
        enum: ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Placed'
    },
    statusHistory: [
        {
            status: {
                type: String,
                enum: ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled']
            },
            timestamp: {
                type: Date,
                default: Date.now
            },
            note: String
        }
    ],
    isCancelled: {
        type: Boolean,
        default: false
    },
    cancellationReason: String,
    cancelledAt: Date,
  },
  {
    timestamps: true,
  }
);


export default mongoose.model('Order', orderSchema);    