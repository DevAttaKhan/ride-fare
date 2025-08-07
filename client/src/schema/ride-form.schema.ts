import z from "zod";

export const rideFormSchema = z.object({
  pickupLocation: z.object({ lat: z.number(), lng: z.number() }),
  dropoffLocation: z.object({ lat: z.number(), lng: z.number() }),
  pickupName: z.string(),
  dropoffName: z.string(),
  datetime: z
    .string()
    .min(1, "Date & time required")
    .refine((val) => new Date(val) > new Date(), {
      message: "Must be in the future",
    }),
  rideType: z.enum(["economy", "business", "van"]),
  promo: z.string().optional(),
});

export type RideForm = z.infer<typeof rideFormSchema>;
