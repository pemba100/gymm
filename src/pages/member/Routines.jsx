import { useEffect, useState } from "react";
import api from "../../services/api"
import { FiEdit, FiTrash2 } from "react-icons/fi";

const Routines = () => {
  const [routines, setRoutines] = useState([]);

  useEffect(() => {
    const fetchRoutines = async () => {
      try {
        const res = await api.get("/routines");
        setRoutines(res.data || []);
      } catch (error) {
        console.error("Error fetching routines:", error);
      }
    };

    fetchRoutines();
  }, []);



  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">🏋️ Workout Routines</h2>
        <span className="text-sm text-gray-500">Total: {routines.length}</span>
      </div>

      {routines.length === 0 ? (
        <div className="text-center py-10 text-gray-500">No routines found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routines.map((routine) => (
            <div
              key={routine.id}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                {routine.name || "No Name"}
              </h3>

              <div className="my-4 h-px bg-gray-100" />

              <div className="space-y-2 text-sm text-gray-600">
                <p>
                  <span className="font-medium text-gray-700">Sets:</span>{" "}
                  {routine.sets || "-"}
                </p>
                <p>
                  <span className="font-medium text-gray-700">Reps:</span>{" "}
                  {routine.reps || "-"}
                </p>
                <p>
                  <span className="font-medium text-gray-700">Rest:</span>{" "}
                  {routine.resttime || "-"} sec
                </p>
              </div>

          
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Routines;
