"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react"; // icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="text-2xl font-bold text-green-700">HandPick</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          <a href="/" className="text-gray-700 hover:text-green-700 font-medium">
            Home
          </a>
          <a href="/workers" className="text-gray-700 hover:text-green-700 font-medium">
            Find Workers
          </a>
          <a href="/managers" className="text-gray-700 hover:text-green-700 font-medium">
            Manager Dashboard
          </a>
          <a href="/notifications" className="text-gray-700 hover:text-green-700 font-medium">
            Notifications
          </a>
          
          {/* CTA Buttons */}
          <a
            href="/register-worker"
            className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700"
          >
            Register as Worker
          </a>
          <a
            href="/login"
            className="px-4 py-2 border border-green-600 text-green-700 rounded-xl hover:bg-green-600 hover:text-white"
          >
            Login
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col space-y-4 p-4">
            <a href="/" className="text-gray-700 hover:text-green-700 font-medium">
              Home
            </a>
            <a href="/workers" className="text-gray-700 hover:text-green-700 font-medium">
              Find Workers
            </a>
            <a href="/managers" className="text-gray-700 hover:text-green-700 font-medium">
              Manager Dashboard
            </a>
            <a href="/notifications" className="text-gray-700 hover:text-green-700 font-medium">
              Notifications
            </a>

            <a
              href="/register-worker"
              className="px-4 py-2 bg-green-600 text-white rounded-xl text-center hover:bg-green-700"
            >
              Register as Worker
            </a>
            <a
              href="/login"
              className="px-4 py-2 border border-green-600 text-green-700 rounded-xl text-center hover:bg-green-600 hover:text-white"
            >
              Login
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
