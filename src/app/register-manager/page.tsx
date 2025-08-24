"use client";

import { useState } from "react";

export default function RegisterManagerPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    company: "",
    phone: "",
    location: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Manager Registration Data:", form);
    // 👉 Later: Send this data to backend via API call
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center text-green-700">
          Register as Manager
        </h1>
        <p className="text-center text-gray-600 mt-2">
          Create your account to start hiring workers.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a strong password"
              value={form.password}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
              required
            />
          </div>

          {/* Company */}
          <div>
            <label className="block text-gray-700 font-medium">
              Company / Organization (Optional)
            </label>
            <input
              type="text"
              name="company"
              placeholder="Enter company/organization"
              value={form.company}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 font-medium">Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={form.phone}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-700 font-medium">Location</label>
            <input
              type="text"
              name="location"
              placeholder="Enter city or area"
              value={form.location}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition"
          >
            Register
          </button>

          {/* Already have an account */}
          <p className="text-center text-gray-600 mt-4">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-green-600 font-semibold hover:underline"
            >
              Login here
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
