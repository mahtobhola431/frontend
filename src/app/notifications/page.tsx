"use client";

import { useState } from "react";
import { Bell, CheckCircle, Trash2 } from "lucide-react";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: "New Worker Available",
      message: "A new worker skilled in Masonry has registered.",
      time: "2 mins ago",
      read: false,
    },
    {
      id: 2,
      title: "Project Update",
      message: "Manager Rajesh Singh updated project status.",
      time: "1 hour ago",
      read: true,
    },
    {
      id: 3,
      title: "Payment Reminder",
      message: "Your pending invoice is due tomorrow.",
      time: "3 hours ago",
      read: false,
    },
  ]);

  // mark single notification as read
  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  // clear all notifications
  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-green-700 flex items-center gap-2">
            <Bell className="w-7 h-7 text-green-700" />
            Notifications
          </h1>
          {notifications.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600"
            >
              <Trash2 className="w-4 h-4" /> Clear All
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {notifications.length === 0 ? (
            <p className="text-center text-gray-500">No notifications 🎉</p>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-2xl shadow-md flex justify-between items-start ${
                  n.read ? "bg-white" : "bg-green-50 border-l-4 border-green-600"
                }`}
              >
                <div>
                  <h2 className="font-semibold text-gray-800">{n.title}</h2>
                  <p className="text-gray-600">{n.message}</p>
                  <span className="text-sm text-gray-400">{n.time}</span>
                </div>
                {!n.read && (
                  <button
                    onClick={() => markAsRead(n.id)}
                    className="ml-4 flex items-center gap-1 px-3 py-1 text-sm bg-green-600 text-white rounded-xl hover:bg-green-700"
                  >
                    <CheckCircle className="w-4 h-4" /> Mark as Read
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
