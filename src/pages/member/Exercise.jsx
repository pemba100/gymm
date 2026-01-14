import { useEffect, useState } from "react";
import api from "../../services/api"
import { FiEdit, FiTrash2 } from "react-icons/fi";

const Exercise = () => {
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const res = await api.get("/exercises");
        setExercises(res.data || []);
      } catch (error) {
        console.error("Error fetching exercises:", error);
      }
    };

    fetchExercises();
  }, []);



  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">🏋️ Exercises</h2>
        <span className="text-sm text-gray-500">
          Total: {exercises.length}
        </span>
      </div>

      {exercises.length === 0 ? (
        <div className="text-center py-10 text-gray-500">No exercises found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exercises.map((exercise) => (
            <div
              key={exercise.id}
              className="group bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                {exercise.name || "No Name"}
              </h3>

              <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                {exercise.description || "No Description"}
              </p>

              <div className="my-3 h-px bg-gray-100" />

              <p className="text-sm text-gray-700">
                <span className="font-medium text-gray-900">Instruction:</span>{" "}
                {exercise.instruction || "No Instruction"}
              </p>

           
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Exercise;
