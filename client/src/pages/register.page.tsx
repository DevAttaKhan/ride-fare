import React, { useState } from "react";
import "../ride-booking.css";
import { useForm } from "react-hook-form";
import { registerFormSchema, type RegisterForm } from "../schema/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import InputField from "../components/ui/input-field";
import { register } from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import { toast } from "react-toastify";

export const RegisterPage: React.FC = () => {
  const [token, setToken] = useLocalStorage<string>("token", "");
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const { control, handleSubmit } = useForm<RegisterForm>({
    resolver: zodResolver(registerFormSchema),
    mode: "onChange",
  });
  const onSubmit = async (data: RegisterForm) => {
    const toastId = toast.loading("Registering...");
    try {
      setIsLoading(true);
      const res = await register(data);

      if (res.status === 201) {
        toast.update(toastId, {
          render: "Registration successful! Redirecting to login...",
          type: "success",
          isLoading: false,
          autoClose: 3000,
        });
        setToken(res.data.token);
        navigate("/");
      }
    } catch (e: any) {
      toast.update(toastId, {
        render: e.message || "Registration failed",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <form
        className="ride-form"
        onSubmit={handleSubmit(onSubmit)}
        style={{ maxWidth: 370 }}
      >
        <h2>Register</h2>
        <InputField
          control={control}
          name="fullName"
          placeholder="Your full name"
          type="text"
          label="Full Name"
        />
        <InputField
          control={control}
          name="phoneNumber"
          placeholder="Enter your Phone number"
          type="text"
          label="Phone Number"
        />
        <InputField
          control={control}
          name="password"
          placeholder="Enter your Password"
          type="password"
          label="Password"
        />
        <InputField
          control={control}
          name="confirmPassword"
          placeholder="Confirm your Password"
          type="password"
          label="Confirm Password"
        />
        <button type="submit" className="submit-btn">
          {isLoading ? "...." : "Register"}
        </button>
        <div style={{ textAlign: "center", marginTop: 12 }}>
          <span style={{ fontSize: "0.98em" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#1976d2" }}>
              Login
            </Link>
          </span>
        </div>
      </form>
    </div>
  );
};
