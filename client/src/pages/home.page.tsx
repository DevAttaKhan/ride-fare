import React, { useEffect, useState } from "react";
import {
  bookRide,
  getMyRide,
  cancelRide,
} from "../services/ride-booking.service";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapSelector, BookedRide } from "../components/common";
import { SearchDropdown } from "../components/ui";
import {
  getDistanceAndTime,
  getPlacesSuggestions,
} from "../services/places.service";
import { calculateFare } from "../utils/calculate-fare";
import { rideFormSchema, type RideForm } from "../schema/ride-form.schema";
import { RIDE_TYPES } from "../data";
import type { IRideBooking } from "../types";

export const HomePage: React.FC = () => {
  const [isFareLoading, setIsFareLoading] = useState(false);
  const [places, setPlaces] = useState<any>([]);
  const [fare, setFare] = useState<number | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [loadingRide, setLoadingRide] = useState(false);
  const [lastRide, setLastRide] = useState<IRideBooking | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<RideForm>({
    resolver: zodResolver(rideFormSchema),
    defaultValues: { rideType: "economy" }, // Default ride type
    mode: "onChange",
  });

  const pickup = watch("pickupLocation");
  const dropoff = watch("dropoffLocation");
  const rideType = watch("rideType");

  const handleInputPickupChange = async (value: string) => {
    if (!value) return;
    const places = await getPlacesSuggestions(value);
    if (places.length > 0) {
      setPlaces(
        places.map((p) => ({ name: p.name, id: p.name, location: p.location }))
      );
    }
  };

  useEffect(() => {
    const fetchDistanceAndTime = async () => {
      if (!pickup?.lat || !pickup?.lng || !dropoff?.lat || !dropoff?.lng) {
        console.warn(
          "Pickup or dropoff location is incomplete. Skipping API call."
        );
        return;
      }

      try {
        setIsFareLoading(true);
        const res = await getDistanceAndTime(
          [{ location: [pickup.lng, pickup.lat] }],
          [{ location: [dropoff.lng, dropoff.lat] }]
        );
        const fare = calculateFare({
          rideType,
          distanceKm: res.distanceInKm,
          durationMin: res.durationInMin,
        });
        setFare(fare);
        setDistance(res.distanceInKm);
        setTime(Math.round(res.durationInMin));
        setIsFareLoading(false);
      } catch (error) {
        console.error("Error fetching distance and time:", error);
      }
    };

    fetchDistanceAndTime();
  }, [pickup, dropoff, rideType]);

  const onSubmit = async (data: RideForm) => {
    try {
      setLoadingRide(true);
      const payload = {
        ...data,
        estimatedFare: fare,
        distanceKm: distance,
        duration: time ? `${time} min` : "",
      };
      const res = await bookRide(payload);
      setLastRide(res.data);
    } catch (e: any) {
      alert(e?.response?.data?.message || e.message || "Booking failed");
    } finally {
      setLoadingRide(false);
    }
  };

  // On mount, fetch last ride if exists
  useEffect(() => {
    const fetchLastRide = async () => {
      try {
        const { data } = await getMyRide();
        if (!data) return;
        setLastRide(data);
      } catch (e: any) {
        console.log(e.message);
      }
    };

    fetchLastRide();
  }, [setValue]);

  const handleCancel = async (id: string) => {
    try {
      await cancelRide(id);
      setLastRide(null);
      reset();
    } catch (e: any) {
      alert(e?.response?.data?.message || e.message || "Cancel failed");
    }
  };

  return (
    <div className="flex flex-col-reverse md:flex-row h-[calc(100vh-80px)]  overflow-hidden ">
      {/* Sidebar Form */}
      <div className="w-full md:max-w-md bg-white rounded-none s shadow-lg p-6 flex flex-col gap-4 z-10 h-96    md:h-[calc(100vh-80px)] overflow-y-auto">
        <div>
          <SearchDropdown
            options={places}
            placeholder={""}
            label="Pickup Location"
            onInputChange={handleInputPickupChange}
            error={errors.pickupLocation?.message}
            onSelect={(option: any) => {
              setValue("pickupLocation", option.location, {
                shouldTouch: true,
                shouldValidate: true,
              });
              setValue("pickupName", option.name, {
                shouldTouch: true,
                shouldValidate: true,
              });
            }}
          />
        </div>

        <div>
          <SearchDropdown
            options={places}
            placeholder={""}
            onInputChange={handleInputPickupChange}
            error={errors.dropoffLocation?.message}
            label="Dropoff Location"
            onSelect={(option: any) => {
              setValue("dropoffLocation", option.location, {
                shouldTouch: true,
                shouldValidate: true,
              });
              setValue("dropoffName", option.name, {
                shouldTouch: true,
                shouldValidate: true,
              });
            }}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="font-medium">Travel Date & Time *</label>
          <input
            type="datetime-local"
            className="input input-bordered rounded px-3 py-2 border border-gray-300"
            {...register("datetime")}
          />
          {errors.datetime && (
            <span className="text-red-600 text-xs">
              {errors.datetime.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="font-medium">Ride Type *</label>
          <div className="flex gap-2">
            {RIDE_TYPES.map((rt) => (
              <button
                key={rt.value}
                type="button"
                className={`flex-1 px-2 py-2 rounded border ${
                  rideType === rt.value
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-gray-100 border-gray-300 text-gray-700"
                }`}
                title={rt.tooltip}
                onClick={() =>
                  setValue(
                    "rideType",
                    rt.value as "economy" | "business" | "van",
                    {
                      shouldTouch: true,
                      shouldValidate: true,
                    }
                  )
                }
              >
                <span className="block font-semibold">{rt.label}</span>
                <span className="block text-xs">{rt.tooltip}</span>
              </button>
            ))}
          </div>
          {errors.rideType && (
            <span className="text-red-600 text-xs">
              {errors.rideType.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="font-medium">Estimated Fare:</label>
          <div className="text-lg font-bold px-2 py-1 rounded bg-green-100 text-green-700">
            {isFareLoading ? "Calculating..." : fare ? `Rs. ${fare}` : "-"}
          </div>

          <label className="font-medium">Estimated Distance:</label>
          <div className="text-base px-2 py-1 rounded bg-blue-100 text-blue-700">
            {isFareLoading
              ? "Calculating..."
              : distance
              ? `${distance} km`
              : "-"}
          </div>

          <label className="font-medium">Estimated Time:</label>
          <div className="text-base px-2 py-1 rounded bg-yellow-100 text-yellow-700">
            {isFareLoading ? "Calculating..." : time ? `${time} mins` : "-"}
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition"
          onClick={handleSubmit(onSubmit)}
          disabled={loadingRide}
        >
          {loadingRide ? "Booking..." : "Book Ride"}
        </button>

        {/* Show last ride if exists */}
        {lastRide && <BookedRide ride={lastRide} onCancel={handleCancel} />}
      </div>

      {/* Fullscreen Map */}
      <div className="flex-1   ">
        <MapSelector
          pickup={pickup || lastRide?.pickupLocation}
          dropoff={dropoff || lastRide?.dropoffLocation}
        />
      </div>
    </div>
  );
};
