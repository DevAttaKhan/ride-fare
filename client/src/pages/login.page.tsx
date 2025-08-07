import React, { useState } from "react";
import "../ride-booking.css";
import useLocalStorage from "../hooks/useLocalStorage";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { loginFormSchema, type LoginForm } from "../schema/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import InputField from "../components/ui/input-field";
import { login } from "../services/api";
import { toast } from "react-toastify";

export const LoginPage: React.FC = () => {
  const [token, setToken] = useLocalStorage<string>("token", "");
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit } = useForm<LoginForm>({
    resolver: zodResolver(loginFormSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: LoginForm) => {
    const toastId = toast.loading("Processing...");
    try {
      setIsLoading(true);
      const res = await login(data);

      if (res.status === 200) {
        toast.update(toastId, {
          render: "Login successful! Redirecting to login...",
          type: "success",
          isLoading: false,
          autoClose: 3000,
        });
        setToken(res.data.token);
        navigate("/");
      }
    } catch (e: any) {
      toast.update(toastId, {
        render: e.message || "Login failed",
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
        <h2>Login</h2>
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
        <button type="submit" className="submit-btn">
          {isLoading ? "....." : "Login"}
        </button>
        <div style={{ textAlign: "center", marginTop: 12 }}>
          <span style={{ fontSize: "0.98em" }}>
            Don't have an account?{" "}
            <Link to="/signup" style={{ color: "#1976d2" }}>
              Register
            </Link>
          </span>
        </div>
      </form>
    </div>
  );
};
