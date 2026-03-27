import { useState, useEffect } from "react";
import Exercise from "../member/Exercise";
import MuscleGroups from "../member/MuscleGroups";
import api from "../../services/api";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("exercise");
  const [user, setUser] = useState(null);
  const [requests, setRequests] = useState([]);
  const trainerCapacity = 3;

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    if (storedUser?.id) {
      fetchRequests(storedUser.id);
    }
  }, []);

  const fetchRequests = async (trainerId) => {
    try {
      const res = await api.get(`/sessions/trainer/${trainerId}`);
      setRequests(res.data);
    } catch (err) {
      console.error("Failed to fetch requests:", err);
    }
  };

  const allocateSessions = async () => {
    try {
      await api.post(`/sessions/allocate/${user.id}/${trainerCapacity}`);
      fetchRequests(user.id);
    } catch (err) {
      console.error("Failed to allocate sessions:", err);
    }
  };

  const handleLogout = () => {
    if (window.confirm("Logout from Trainer Dashboard?")) {
      localStorage.clear();
      window.location.href = "/";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* LEFT PANEL */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col justify-between sticky top-6 h-[calc(100vh-48px)]">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">🧑‍🏫 Trainer Panel</h2>
            <p className="text-gray-500 mt-1">{user?.fullName || "Trainer"}</p>

            <div className="mt-6 space-y-2">
              <button
                onClick={() => setActiveTab("exercise")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium ${
                  activeTab === "exercise"
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                🏋️ Exercises
              </button>

              <button
                onClick={() => setActiveTab("muscle")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium ${
                  activeTab === "muscle"
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                💪 Muscle Groups
              </button>

              <button
                onClick={() => setActiveTab("sessions")}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium ${
                  activeTab === "sessions"
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                🕒 Session Requests
              </button>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
          >
            Logout
          </button>
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow p-6 min-h-[80vh]">

            {activeTab === "exercise" && <Exercise />}
            {activeTab === "muscle" && <MuscleGroups />}

            {activeTab === "sessions" && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">
                    Session Requests (FCFS)
                  </h2>
                  <button
                    onClick={allocateSessions}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                  >
                    Allocate Sessions
                  </button>
                </div>

                {requests.length === 0 ? (
                  <p className="text-gray-500 text-center py-10">
                    No session requests yet.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {requests.map((r) => (
                      <div
                        key={r.id}
                        className={`p-4 rounded-xl shadow ${
                          r.allocated ? "bg-green-100" : "bg-white"
                        }`}
                      >
                        <p>
                          <strong>Member:</strong> {r.member.fullName}
                        </p>
                        <p className="text-gray-500">{r.member.email}</p>

                        <p>
                          <strong>Requested At:</strong>{" "}
                          {new Date(r.requestTime).toLocaleString()}
                        </p>

                        <p>
                          <strong>Status:</strong>{" "}
                          {r.allocated ? "Allocated ✅" : "Pending ⏳"}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
