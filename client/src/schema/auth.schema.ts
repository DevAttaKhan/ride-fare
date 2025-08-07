import z from "zod";

export const registerFormSchema = z
  .object({
    fullName: z.string("FullName is required").min(2, "FullName required"),
    phoneNumber: z
      .string("phoneNumber is required")
      .regex(/^\d+$/, "Phone number must contain only digits"),
    password: z
      .string("Password is required")
      .min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string("Confirm Password is required")
      .min(6, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type RegisterForm = z.infer<typeof registerFormSchema>;

export const loginFormSchema = z.object({
  phoneNumber: z
    .string("phoneNumber is required")
    .regex(/^\d+$/, "Phone number must contain only digits"),
  password: z
    .string("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export type LoginForm = z.infer<typeof loginFormSchema>;
