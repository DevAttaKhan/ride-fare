// Cancel a ride by ID
export async function cancelRideById(req: Request, res: Response, next: NextFunction) {
  try {
    const userId =
      req.user && typeof req.user === 'object' && 'id' in req.user ? (req.user as any).id : null;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const ride = await rideBookingService.cancelRideById(req.params.id, userId);
    if (!ride) return res.status(404).json({ message: 'Ride not found or not allowed' });
    res.json({ message: 'Ride cancelled', ride });
  } catch (err) {
    next(err);
  }
}
import { Request, Response, NextFunction } from 'express';
import * as rideBookingService from '../services/ride-booking.service';

export async function createRideBooking(req: Request, res: Response, next: NextFunction) {
  try {
    const userId =
      req.user && typeof req.user === 'object' && 'id' in req.user ? (req.user as any).id : null;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const ride = await rideBookingService.createRideBooking({ ...req.body, user: userId });

    res.status(201).json(ride);
  } catch (err) {
    next(err);
  }
}

export async function getUserRide(req: Request, res: Response, next: NextFunction) {
  try {
    const userId =
      req.user && typeof req.user === 'object' && 'id' in req.user ? (req.user as any).id : null;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const rides = await rideBookingService.getUserLastRide(userId);
    const ride = rides?.[0];

    // If the ride is cancelled, return 404
    // This assumes that the ride model has a status field
    if (ride?.status === 'Cancelled') {
      return res.status(200).json(null);
    }
    res.json(ride || null);
  } catch (err) {
    next(err);
  }
}

export async function getRideById(req: Request, res: Response, next: NextFunction) {
  try {
    const ride = await rideBookingService.getRideById(req.params.id);

    if (!ride) return res.status(404).json({ message: 'Ride not found' });

    res.json(ride);
  } catch (err) {
    next(err);
  }
}
