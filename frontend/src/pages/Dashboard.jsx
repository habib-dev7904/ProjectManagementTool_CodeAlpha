import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import socket from "../services/socket";
import { getDashboard } from "../services/dashboardService";

import Footer from "../components/Footer";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
  });

  const loadDashboard = async () => {
    try {
      const data = await getDashboard();
      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadDashboard();

    socket.on("taskCreated", loadDashboard);
    socket.on("taskUpdated", loadDashboard);
    socket.on("taskDeleted", loadDashboard);

    socket.on("projectCreated", loadDashboard);
    socket.on("projectDeleted", loadDashboard);

    return () => {
      socket.off("taskCreated", loadDashboard);
      socket.off("taskUpdated", loadDashboard);
      socket.off("taskDeleted", loadDashboard);

      socket.off("projectCreated", loadDashboard);
      socket.off("projectDeleted", loadDashboard);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-50 flex flex-col">

      <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

        {/* Header */}

        <div className="bg-white rounded-3xl shadow-lg p-6 sm:p-8 lg:p-10 text-center">

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800">
            Project Management Tool
          </h1>

          <p className="text-gray-500 mt-3 text-sm sm:text-lg">
            Welcome Back 👋
          </p>

          <Link
            to="/projects"
            className="inline-block mt-6 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            Go To Projects →
          </Link>

        </div>

        {/* Statistics */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">

          {/* Total Projects */}

          <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-8 text-center">

            <div className="text-5xl mb-4">
              📁
            </div>

            <h2 className="text-lg sm:text-xl font-semibold text-gray-600">
              Total Projects
            </h2>

            <p className="text-5xl sm:text-6xl font-bold text-blue-600 mt-4">
              {stats.totalProjects}
            </p>

          </div>

          {/* Total Tasks */}

          <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-8 text-center">

            <div className="text-5xl mb-4">
              📋
            </div>

            <h2 className="text-lg sm:text-xl font-semibold text-gray-600">
              Total Tasks
            </h2>

            <p className="text-5xl sm:text-6xl font-bold text-green-600 mt-4">
              {stats.totalTasks}
            </p>

          </div>

          {/* Completed Tasks */}

          <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-8 text-center">

            <div className="text-5xl mb-4">
              ✅
            </div>

            <h2 className="text-lg sm:text-xl font-semibold text-gray-600">
              Completed Tasks
            </h2>

            <p className="text-5xl sm:text-6xl font-bold text-purple-600 mt-4">
              {stats.completedTasks}
            </p>

          </div>

        </div>

        {/* Quick Actions */}

        <div className="bg-white rounded-3xl shadow-md mt-10 p-6 sm:p-8">

          <h2 className="text-2xl font-bold mb-6">
            Quick Actions
          </h2>

          <div className="flex flex-col sm:flex-row gap-4">

            <Link
              to="/projects"
              className="w-full sm:w-auto text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              📁 View Projects
            </Link>

            <Link
              to="/projects"
              className="w-full sm:w-auto text-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              ➕ Create New Project
            </Link>

          </div>

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default Dashboard;