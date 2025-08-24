"use client";

import { useState } from "react";

export default function LoginPage() {
  const [role, setRole] = useState("worker");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center text-green-700">Login</h1>
        <p className="text-center text-gray-600 mt-2">
          Welcome back! Please login to continue.
        </p>

        {/* Form */}
        <form className="mt-6 space-y-6">
          {/* Role Selector */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              I am a
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
            >
              <option value="worker">Worker</option>
              <option value="manager">Manager</option>
            </select>
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
              required
            />
          </div>

          {/* Remember Me + Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center text-gray-600">
              <input type="checkbox" className="mr-2" /> Remember me
            </label>
            <a href="/forgot-password" className="text-green-600 hover:underline text-sm">
              Forgot Password?
            </a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition"
          >
            Login
          </button>

          {/* Register Link */}
          <p className="text-center text-gray-600 mt-4">
            New here?{" "}
            <a
              href="/register-worker"
              className="text-green-600 font-semibold hover:underline"
            >
              Register as Worker
            </a>{" "}
            or{" "}
            <a
              href="/register-manager"
              className="text-green-600 font-semibold hover:underline"
            >
              Register as Manager
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
