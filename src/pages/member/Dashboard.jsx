import { useState, useEffect } from "react";
import Exercise from "../member/Exercise";
import MuscleGroups from "../member/MuscleGroups";
import Routines from "../member/Routines";
import api from "../../services/api";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("exercise");
  const [user, setUser] = useState(null);
  const [trainers, setTrainers] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
      console.log("Stored User:", storedUser);
    setUser(storedUser);

    // Fetch all trainers for session requests
    const fetchTrainers = async () => {
      try {
        const res = await api.get("/trainers"); // Endpoint to get all trainers
        setTrainers(res.data);
      } catch (err) {
        console.error("Failed to fetch trainers:", err);
      }
    };

    fetchTrainers();
  }, []);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.clear();
      window.location.href = "/";
    }
  };

  const requestSession = async (trainerId) => {
    console.log("Member ID:", user?.id);
console.log("Trainer ID:", trainerId);
    try {
      await api.post("/sessions/request", {
        memberId: user.id,
        trainerId,
      });
      setMessage("Session requested successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Failed to request session");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-3">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome, {user?.username || "User"} 👋
          </h1>
          <p className="text-gray-500 mt-1">
            Explore exercises, muscle groups, routines, and request sessions
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow transition"
        >
          Logout
        </button>
      </div>

      {/* Stats Panel */}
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

      {/* Tabs */}
      <div className="flex flex-wrap gap-3 mb-6">
        {[
          { key: "exercise", label: "Exercises" },
          { key: "muscle", label: "Muscle Groups" },
          { key: "routine", label: "Routines" },
          { key: "sessions", label: "Request Session" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg font-medium transition cursor-pointer ${
              activeTab === tab.key
                ? "bg-indigo-600 text-white shadow"
                : "bg-white text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-md p-6">
        {activeTab === "exercise" && <Exercise />}
        {activeTab === "muscle" && <MuscleGroups />}
        {activeTab === "routine" && <Routines />}
        {activeTab === "sessions" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Request Training Session</h2>
            {message && <p className="mb-4 text-green-600">{message}</p>}

            {trainers.length === 0 ? (
              <p className="text-gray-500">No trainers available currently.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainers.map((t) => (
                  <div
                    key={t.id}
                    className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
                  >
                    <div>
                      <h3 className="font-semibold">{t.username}</h3>
                      <p className="text-gray-500">{t.email}</p>
                    </div>
                    <button
                      onClick={() => requestSession(t.id)}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                      Request
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

