type RideType = "economy" | "business" | "van";

interface FareRates {
  baseFare: number; // PKR
  perKmRate: number; // PKR per km
  perMinuteRate: number; // PKR per minute
}

// this defines the fare rates for each ride type
// You can adjust these rates as per your requirements
// The rates are in Pakistani Rupees (PKR)
// baseFare is the initial charge for the ride
// perKmRate is the charge for each kilometer traveled
// perMinuteRate is the charge for each minute of travel time
// These rates are just examples and can be modified as needed
const fareRates: Record<RideType, FareRates> = {
  economy: {
    baseFare: 50,
    perKmRate: 20,
    perMinuteRate: 2,
  },
  business: {
    baseFare: 100,
    perKmRate: 30,
    perMinuteRate: 3,
  },
  van: {
    baseFare: 150,
    perKmRate: 50,
    perMinuteRate: 4,
  },
};

interface FareInput {
  rideType: RideType;
  distanceKm: number;
  durationMin: number;
}

export const calculateFare = ({
  rideType,
  distanceKm,
  durationMin,
}: FareInput): number => {
  const rates = fareRates[rideType];
  const fare =
    rates.baseFare +
    rates.perKmRate * distanceKm +
    rates.perMinuteRate * durationMin;

  return Math.round(fare); // Optional: round to nearest PKR
};
