import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth";
import { getAllLocations } from "../api/location";

function Register() {
  const [fullname, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [villages, setVillages] = useState([]);
  const [selectedVillageId, setSelectedVillageId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getAllLocations()
      .then((res) => {
        const villagesOnly = res.data.filter((loc) => loc.type === "VILLAGE");
        setVillages(villagesOnly);
        if (villagesOnly.length > 0) setSelectedVillageId(villagesOnly[0].id);
      })
      .catch((err) => console.error("Error fetching villages:", err));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const data = {
      fullname,
      email,
      password,
      location: { id: selectedVillageId },
    };
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      await register(data);
      setStatus({ type: "success", message: "Account created successfully. You can login now." });
      navigate("/");
    } catch (error) {
      console.error(error);
      setStatus({ type: "error", message: "Registration failed. Please try again." });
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
          <h1 className="text-center text-3xl font-semibold text-slate-800">Create Account</h1>
          <p className="text-center text-sm text-slate-500">Fill in the details below to get started.</p>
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
          <label className="text-sm font-medium text-slate-700" htmlFor="fullName">
            Full Name
          </label>
          <input
            value={fullname}
            onChange={(e) => setFullName(e.target.value)}
            className="input"
            type="text"
            id="fullName"
            placeholder="John Doe"
            autoComplete="name"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input pr-14"
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Create a strong password"
              autoComplete="new-password"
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
          <label className="text-sm font-medium text-slate-700">Village (Location)</label>
          <select
            value={selectedVillageId}
            onChange={(e) => setSelectedVillageId(e.target.value)}
            className="input"
            required
          >
            {villages.map((village) => (
              <option key={village.id} value={village.id}>
                {village.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-slate-500">User must be assigned to a Village</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <Link className="text-sm text-blue-700 hover:text-blue-800 hover:underline" to="/">
            Already have an account? Login
          </Link>
          <button className="btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Register"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;