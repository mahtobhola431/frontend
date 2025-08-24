"use client";

import { useState } from "react";

const managers = [
  {
    id: 1,
    name: "Rajesh Singh",
    skills: ["Team Management", "Construction"],
    experience: 10,
    projects: 25,
    rating: 4.7,
    availability: "Available",
    photo: "https://randomuser.me/api/portraits/men/12.jpg",
    phone: "+91 9812345678",
    email: "rajesh.manager@example.com",
  },
  {
    id: 2,
    name: "Priya Mehta",
    skills: ["Logistics", "Planning"],
    experience: 7,
    projects: 18,
    rating: 4.9,
    availability: "Busy",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    phone: "+91 9876501234",
    email: "priya.manager@example.com",
  },
  {
    id: 3,
    name: "Arun Patel",
    skills: ["Construction", "Safety"],
    experience: 12,
    projects: 40,
    rating: 4.6,
    availability: "Available",
    photo: "https://randomuser.me/api/portraits/men/33.jpg",
    phone: "+91 9123456700",
    email: "arun.manager@example.com",
  },
];

export default function ManagersPage() {
  const [search, setSearch] = useState("");
  const [filterSkill, setFilterSkill] = useState("All Skills");
  const [filterAvailability, setFilterAvailability] = useState("All Availability");
  const [sortBy, setSortBy] = useState("Default");
  const [selectedManager, setSelectedManager] = useState<any | null>(null);

  // Filtering
  let filteredManagers = managers.filter((manager) => {
    const matchesSearch =
      manager.name.toLowerCase().includes(search.toLowerCase()) ||
      manager.skills.some((skill) =>
        skill.toLowerCase().includes(search.toLowerCase())
      );

    const matchesSkill =
      filterSkill === "All Skills" || manager.skills.includes(filterSkill);

    const matchesAvailability =
      filterAvailability === "All Availability" ||
      manager.availability === filterAvailability;

    return matchesSearch && matchesSkill && matchesAvailability;
  });

  // Sorting
  if (sortBy === "Name") {
    filteredManagers.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "Skill") {
    filteredManagers.sort((a, b) =>
      a.skills[0].localeCompare(b.skills[0])
    );
  } else if (sortBy === "Experience") {
    filteredManagers.sort((a, b) => b.experience - a.experience);
  } else if (sortBy === "Rating") {
    filteredManagers.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-green-700 mb-6">Browse Managers</h1>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row flex-wrap items-center gap-4 mb-8">
          <input
            type="text"
            placeholder="Search by name or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:flex-1 px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
          />

          <select
            value={filterSkill}
            onChange={(e) => setFilterSkill(e.target.value)}
            className="px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
          >
            <option>All Skills</option>
            <option>Team Management</option>
            <option>Construction</option>
            <option>Planning</option>
            <option>Logistics</option>
            <option>Safety</option>
          </select>

          <select
            value={filterAvailability}
            onChange={(e) => setFilterAvailability(e.target.value)}
            className="px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
          >
            <option>All Availability</option>
            <option>Available</option>
            <option>Busy</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border rounded-xl text-black focus:ring-2 focus:ring-green-600 outline-none"
          >
            <option>Default</option>
            <option>Name</option>
            <option>Skill</option>
            <option>Experience</option>
            <option>Rating</option>
          </select>
        </div>

        {/* Manager Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredManagers.map((manager) => (
            <div
              key={manager.id}
              className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4">
                <img
                  src={manager.photo}
                  alt={manager.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {manager.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    ⭐ {manager.rating} | {manager.experience} yrs exp.
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <p className="text-gray-700">
                  <span className="font-medium">Skills:</span>{" "}
                  {manager.skills.join(", ")}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Projects:</span> {manager.projects}
                </p>
                <p
                  className={`font-medium ${
                    manager.availability === "Available"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {manager.availability}
                </p>
              </div>

              <button
                onClick={() => setSelectedManager(manager)}
                className="mt-4 w-full py-2 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition"
              >
                Contact Manager
              </button>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredManagers.length === 0 && (
          <p className="text-center text-gray-600 mt-10">
            No managers found matching your search.
          </p>
        )}

        {/* Contact Modal */}
        {selectedManager && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-2xl w-[90%] max-w-md shadow-lg">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Contact {selectedManager.name}
              </h2>
              <p className="text-gray-700 mb-2">
                <span className="font-medium">Phone:</span> {selectedManager.phone}
              </p>
              <p className="text-gray-700 mb-2">
                <span className="font-medium">Email:</span> {selectedManager.email}
              </p>
              <p className="text-gray-700 mb-2">
                <span className="font-medium">Skills:</span>{" "}
                {selectedManager.skills.join(", ")}
              </p>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setSelectedManager(null)}
                  className="px-4 py-2 bg-gray-300 rounded-xl text-gray-800 font-medium hover:bg-gray-400"
                >
                  Close
                </button>
                <a
                  href={`tel:${selectedManager.phone}`}
                  className="px-4 py-2 bg-green-600 rounded-xl text-white font-medium hover:bg-green-700"
                >
                  Call Now
                </a>
                <a
                  href={`mailto:${selectedManager.email}`}
                  className="px-4 py-2 bg-blue-600 rounded-xl text-white font-medium hover:bg-blue-700"
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
