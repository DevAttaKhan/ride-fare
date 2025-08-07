import { Router } from 'express';
import passport from 'passport';
import * as rideBookingController from '../controllers/ride-booking.controller';
import { validateRideBooking } from '../validators/ride-booking.validator';

const router = Router();

// All routes require JWT auth
router.use(passport.authenticate('jwt', { session: false }));

router.post('/', validateRideBooking, rideBookingController.createRideBooking);
router.get('/my', rideBookingController.getUserRide);

// Cancel a ride by ID
router.patch('/:id/cancel', rideBookingController.cancelRideById);
router.get('/:id', rideBookingController.getRideById);

export default router;
