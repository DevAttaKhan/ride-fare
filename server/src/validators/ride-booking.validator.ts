import { body, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const validateRideBooking = [
  body('pickupLocation.lat').isNumeric().withMessage('Pickup latitude required'),
  body('pickupLocation.lng').isNumeric().withMessage('Pickup longitude required'),
  body('dropoffLocation.lat').isNumeric().withMessage('Dropoff latitude required'),
  body('dropoffLocation.lng').isNumeric().withMessage('Dropoff longitude required'),
  body('pickupName').isString().notEmpty(),
  body('dropoffName').isString().notEmpty(),
  body('datetime').isISO8601().toDate(),
  body('rideType').isIn(['economy', 'business', 'van']),
  body('estimatedFare').isNumeric(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];
