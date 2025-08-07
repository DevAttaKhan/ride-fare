import React from "react";
import type { IRideBooking } from "../../types";

type Props = {
  ride: IRideBooking;
  onCancel: (rideId: string) => void;
};

export const BookedRide: React.FC<Props> = ({ ride, onCancel }) => {
  return (
    <div className="mt-6 p-4 border rounded bg-gray-50">
      <div className="font-bold mb-2">Last Booked Ride</div>
      <div>
        <b>Pickup:</b> {ride.pickupName}
      </div>
      <div>
        <b>Dropoff:</b> {ride.dropoffName}
      </div>
      <div>
        <b>Date/Time:</b> {new Date(ride.datetime).toLocaleString()}
      </div>
      <div>
        <b>Type:</b> {ride.rideType}
      </div>
      <div>
        <b>Status:</b> {ride.status}
      </div>
      <div>
        <b>Fare:</b> Rs. {ride.estimatedFare}
      </div>
      {ride.status === "Pending" && (
        <button
          onClick={() => onCancel(ride._id)}
          className="mt-2 bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
        >
          Cancel
        </button>
      )}
    </div>
  );
};
