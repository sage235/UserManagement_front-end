import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api/auth";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const navigate = useNavigate();

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await login(form.email, form.password);
      if (res.data) {
        setStatus({ type: "success", message: "Login successful!" });
        navigate("/users");
      }
    } catch (err) {
      const errorMsg = err.response?.data;
      let displayMsg = "Login failed. Please check your credentials.";
      if (typeof errorMsg === "string") {
        if (errorMsg.toLowerCase().includes("invalid email")) {
          displayMsg = "❌ Invalid email address.";
        } else if (errorMsg.toLowerCase().includes("invalid password")) {
          displayMsg = "❌ Incorrect password.";
        } else {
          displayMsg = errorMsg;
        }
      }
      setStatus({ type: "error", message: displayMsg });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-linear-to-br from-slate-100 via-cyan-50 to-blue-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md flex flex-col gap-4 bg-white/95 border border-slate-200 rounded-2xl p-7 shadow-[0_18px_45px_rgba(15,23,42,0.12)]"
        noValidate
      >
        <div className="flex flex-col gap-1">
          <h1 className="text-center text-3xl font-semibold text-slate-800">Login</h1>
          <p className="text-center text-sm text-slate-500">Use your account details to continue.</p>
        </div>

        {status.message && (
          <p
            className={`rounded-lg px-3 py-2 text-sm border ${
              status.type === "error"
                ? "bg-red-50 text-red-700 border-red-200"
                : "bg-emerald-50 text-emerald-700 border-emerald-200"
            }`}
          >
            {status.message}
          </p>
        )}

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="input"
            type="email"
            id="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700" htmlFor="password">
            Password
          </label>
          <div className="relative flex items-center">
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              className="input pr-14"
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className="absolute right-3 text-xs font-semibold text-slate-500 hover:text-slate-700"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Link className="text-sm text-blue-700 hover:text-blue-800 hover:underline" to="/register">
            Don&apos;t have an account? Register
          </Link>
          <button className="btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Login"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;