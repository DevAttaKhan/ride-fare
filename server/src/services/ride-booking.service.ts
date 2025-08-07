// Cancel a ride by ID (only if user owns it and it's not already cancelled)
export async function cancelRideById(id: string, userId: string) {
  const ride = await RideBooking.findOne({ _id: id, user: userId });
  if (!ride) return null;
  if (ride.status === 'Cancelled') return ride;
  ride.status = 'Cancelled';
  await ride.save();
  return ride;
}
import RideBooking from '../models/ride-booking.model';
import { Types } from 'mongoose';

export async function createRideBooking(data: any) {
  // Add validation here as needed
  const ride = new RideBooking(data);
  return await ride.save();
}

export async function getUserRides(userId: string) {
  return RideBooking.find({ user: new Types.ObjectId(userId) }).sort({ createdAt: -1 });
}

export async function getUserLastRide(userId: string) {
  return RideBooking.find({ user: new Types.ObjectId(userId) })
    .sort({ createdAt: -1 })
    .limit(1);
}

export async function getRideById(id: string) {
  return RideBooking.findById(id);
}
