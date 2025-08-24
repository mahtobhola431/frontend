"use client";

import { useState } from "react";

const workers = [
  {
    id: 1,
    name: "Ramesh Kumar",
    skills: ["Plumbing", "Repair"],
    experience: 5,
    rate: 500,
    availability: "Free",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 4.5,
    phone: "+91 9876543210",
  },
  {
    id: 2,
    name: "Amit Sharma",
    skills: ["Construction", "Masonry"],
    experience: 8,
    rate: 750,
    availability: "Busy",
    photo: "https://randomuser.me/api/portraits/men/45.jpg",
    rating: 4.8,
    phone: "+91 9998887776",
  },
  {
    id: 3,
    name: "Sita Devi",
    skills: ["Delivery", "Helper"],
    experience: 3,
    rate: 400,
    availability: "Free",
    photo: "https://randomuser.me/api/portraits/women/25.jpg",
    rating: 4.2,
    phone: "+91 9123456780",
  },
];

export default function WorkersPage() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default"); // <-- NEW
  const [selectedWorker, setSelectedWorker] = useState<any | null>(null);

  // Filter workers by search
  let filteredWorkers = workers.filter(
    (worker) =>
      worker.name.toLowerCase().includes(search.toLowerCase()) ||
      worker.skills.some((skill) =>
        skill.toLowerCase().includes(search.toLowerCase())
      )
  );

  // Sorting logic
  if (sortBy === "experience") {
    filteredWorkers = [...filteredWorkers].sort(
      (a, b) => b.experience - a.experience
    );
  } else if (sortBy === "rate") {
    filteredWorkers = [...filteredWorkers].sort((a, b) => a.rate - b.rate);
  } else if (sortBy === "rating") {
    filteredWorkers = [...filteredWorkers].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-green-700 mb-6">
          Browse Workers
        </h1>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
          <input
            type="text"
            placeholder="Search by name or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:flex-1 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
          />

          {/* Sort dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
          >
            <option value="default">Sort By</option>
            <option value="experience">Experience (High → Low)</option>
            <option value="rate">Rate (Low → High)</option>
            <option value="rating">Rating (High → Low)</option>
          </select>
        </div>

        {/* Worker Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredWorkers.map((worker) => (
            <div
              key={worker.id}
              className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4">
                <img
                  src={worker.photo}
                  alt={worker.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {worker.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    ⭐ {worker.rating} | {worker.experience} yrs exp.
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <p className="text-gray-700">
                  <span className="font-medium">Skills:</span>{" "}
                  {worker.skills.join(", ")}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Rate:</span> ₹{worker.rate}/day
                </p>
                <p
                  className={`font-medium ${
                    worker.availability === "Free"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {worker.availability}
                </p>
              </div>

              {/* Contact button */}
              <button
                onClick={() => setSelectedWorker(worker)}
                className="mt-4 w-full py-2 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition"
              >
                Contact Worker
              </button>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredWorkers.length === 0 && (
          <p className="text-center text-gray-600 mt-10">
            No workers found matching your search.
          </p>
        )}

        {/* Contact Modal */}
        {selectedWorker && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-2xl w-[90%] max-w-md shadow-lg">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Contact {selectedWorker.name}
              </h2>
              <p className="text-gray-700 mb-2">
                <span className="font-medium">Phone:</span>{" "}
                {selectedWorker.phone}
              </p>
              <p className="text-gray-700 mb-2">
                <span className="font-medium">Skills:</span>{" "}
                {selectedWorker.skills.join(", ")}
              </p>
              <p className="text-gray-700 mb-2">
                <span className="font-medium">Rate:</span> ₹
                {selectedWorker.rate}/day
              </p>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setSelectedWorker(null)}
                  className="px-4 py-2 bg-gray-300 rounded-xl text-gray-800 font-medium hover:bg-gray-400"
                >
                  Close
                </button>
                <a
                  href={`tel:${selectedWorker.phone}`}
                  className="px-4 py-2 bg-green-600 rounded-xl text-white font-medium hover:bg-green-700"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
