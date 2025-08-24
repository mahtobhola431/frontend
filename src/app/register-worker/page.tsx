"use client";

import { useState } from "react";

export default function RegisterWorkerPage() {
  const [availability, setAvailability] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 text-white py-6 text-center">
        <h1 className="text-3xl font-bold">Worker Registration</h1>
        <p className="text-lg mt-2">Create your profile and get discovered by managers</p>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto p-6 rounded-2xl shadow-lg mt-8">
        <form className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full mt-2 px-4 py-2 text-black border rounded-xl focus:ring-2 focus:ring-green-600 outline-none"
              required
            />
          </div>

          {/* Age & Gender */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-medium">Age</label>
              <input
                type="number"
                placeholder="Enter your age"
                className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Gender</label>
              <select className="w-full mt-2 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-600 outline-none text-black">
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          {/* Skills */}
          <div>
            <label className="block text-gray-700 font-medium">Skills</label>
            <select
              multiple
              className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
            >
              <option>Plumbing</option>
              <option>Construction</option>
              <option>Delivery</option>
              <option>Painting</option>
              <option>Electrician</option>
            </select>
            <p className="text-sm text-gray-500 mt-1">Hold CTRL (Windows) or CMD (Mac) to select multiple</p>
          </div>

          {/* Experience & Rate */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-medium">Years of Experience</label>
              <input
                type="number"
                placeholder="e.g., 5"
                className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Rate (per day/hour)</label>
              <input
                type="text"
                placeholder="e.g., ₹500/day or ₹100/hour"
                className="w-full mt-2 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
              />
            </div>
          </div>

          {/* Availability */}
          <div className="flex items-center space-x-3">
            <label className="text-gray-700 font-medium">Availability:</label>
            <button
              type="button"
              onClick={() => setAvailability(!availability)}
              className={`px-4 py-2 rounded-xl text-white ${
                availability ? "bg-green-600" : "bg-red-600"
              }`}
            >
              {availability ? "Free" : "Busy"}
            </button>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-gray-700 font-medium">Upload Photo / Documents</label>
            <input
              type="file"
              accept="image/*,.pdf"
              className="w-full mt-2 px-4 py-2 border rounded-xl text-black bg-gray-50"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
