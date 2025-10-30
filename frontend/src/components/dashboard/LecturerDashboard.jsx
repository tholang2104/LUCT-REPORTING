// src/components/dashboard/LecturerDashboard.js
import React from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

const LecturerDashboard = () => {
  const attendanceData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "Student Attendance",
        data: [45, 50, 48, 52],
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-800 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">LUCT Faculty</h1>
        <nav>
          <ul className="space-y-4">
            <li className="hover:bg-blue-700 p-2 rounded">Dashboard</li>
            <li className="hover:bg-blue-700 p-2 rounded">Reports</li>
            <li className="hover:bg-blue-700 p-2 rounded">Courses</li>
            <li className="hover:bg-blue-700 p-2 rounded">Monitoring</li>
            <li className="hover:bg-blue-700 p-2 rounded">Logout</li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h2 className="text-3xl font-semibold mb-6">Lecturer Dashboard</h2>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <h3 className="text-gray-500">Total Classes</h3>
            <p className="text-3xl font-bold">12</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <h3 className="text-gray-500">Reports Submitted</h3>
            <p className="text-3xl font-bold">9</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <h3 className="text-gray-500">Average Attendance</h3>
            <p className="text-3xl font-bold">83%</p>
          </div>
        </div>

        {/* Attendance Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Weekly Attendance Trend</h3>
          <Bar data={attendanceData} />
        </div>
      </main>
    </div>
  );
};

export default LecturerDashboard;
