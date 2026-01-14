import { useState, useEffect } from "react";
import Routines from "../member/Routines"
import Exercise from "../member/Exercise"
import MuscleGroups from "../member/MuscleGroups"

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("exercise");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);


  
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      window.location.href = "/"; 
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-3">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome, {user?.username || "User"} 👋
          </h1>
          <p className="text-gray-500 mt-1">
            Explore exercises, muscle groups, and routines
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow transition"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow flex items-center justify-between">
          <div>
            <h3 className="text-gray-500">Exercises</h3>
            <p className="text-2xl font-bold text-indigo-600">🏋️</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow flex items-center justify-between">
          <div>
            <h3 className="text-gray-500">Muscle Groups</h3>
            <p className="text-2xl font-bold text-indigo-600">💪</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow flex items-center justify-between">
          <div>
            <h3 className="text-gray-500">Routines</h3>
            <p className="text-2xl font-bold text-indigo-600">📋</p>
          </div>
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setActiveTab("exercise")}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            activeTab === "exercise"
              ? "bg-indigo-600 text-white shadow"
              : "bg-white text-gray-700 hover:bg-gray-200"
          }`}
        >
          Exercises
        </button>

        <button
          onClick={() => setActiveTab("muscle")}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            activeTab === "muscle"
              ? "bg-indigo-600 text-white shadow"
              : "bg-white text-gray-700 hover:bg-gray-200"
          }`}
        >
          Muscle Groups
        </button>

        <button
          onClick={() => setActiveTab("routine")}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            activeTab === "routine"
              ? "bg-indigo-600 text-white shadow"
              : "bg-white text-gray-700 hover:bg-gray-200"
          }`}
        >
          Routines
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        {activeTab === "exercise" && <Exercise />}
        {activeTab === "muscle" && <MuscleGroups />}
        {activeTab === "routine" && <Routines />}
      </div>
    </div>
  );
};

export default Dashboard;
