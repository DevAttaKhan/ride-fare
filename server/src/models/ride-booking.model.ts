import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema(
  {
    lat: {
      type: Number,
      required: true,
    },
    lng: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

const rideBookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  pickupLocation: {
    type: locationSchema,
    required: true,
  },
  dropoffLocation: {
    type: locationSchema,
    required: true,
  },
  pickupName: {
    type: String,
    required: true,
    trim: true,
  },
  dropoffName: {
    type: String,
    required: true,
    trim: true,
  },
  datetime: {
    type: Date,
    required: true,
  },
  rideType: {
    type: String,
    enum: ['economy', 'business', 'van'],
    required: true,
  },
  distanceKm: {
    type: Number,
    default: 0,
  },
  duration: {
    type: String,
    default: '',
  },
  estimatedFare: {
    type: Number,
    default: 0,
  },
  promoCode: {
    type: String,
    default: null,
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('RideBooking', rideBookingSchema);
