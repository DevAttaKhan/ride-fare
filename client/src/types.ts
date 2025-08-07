export interface IRideBooking {
  _id: string;
  user: string;
  pickupLocation: IRideLocation;
  dropoffLocation: IRideLocation;
  pickupName: string;
  dropoffName: string;
  datetime: string;
  rideType: string;
  distanceKm: number;
  duration: string;
  estimatedFare: number;
  promoCode: any;
  status: string;
  createdAt: string;
  __v: number;
}

export interface IRideLocation {
  lat: number;
  lng: number;
}
