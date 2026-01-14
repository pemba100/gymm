import { useEffect, useState } from "react";
import api from "../../services/api"
import { FiEdit, FiTrash2 } from "react-icons/fi";

const MuscleGroups = () => {
  const [muscles, setMuscles] = useState([]);

  useEffect(() => {
    const fetchMuscles = async () => {
      try {
        const res = await api.get("/musclegroups");
        setMuscles(res.data || []);
      } catch (error) {
        console.error("Error fetching muscle groups:", error);
      }
    };

    fetchMuscles();
  }, []);



  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">💪 Muscle Groups</h2>
        <span className="text-sm text-gray-500">Total: {muscles.length}</span>
      </div>

      {muscles.length === 0 ? (
        <div className="text-center py-10 text-gray-500">No muscle groups found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {muscles.map((muscle) => (
            <div
              key={muscle.id}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                {muscle.name || "No Name"}
              </h3>

              <div className="my-3 h-px bg-gray-100" />

              <p className="text-sm text-gray-600 line-clamp-3">
                {muscle.description || "No Description"}
              </p>

        
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MuscleGroups;
