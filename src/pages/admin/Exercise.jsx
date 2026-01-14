import { useEffect, useState } from "react";
import api from "../../services/api";
import { FiEdit, FiTrash2 } from "react-icons/fi";

const Exercise = () => {
  const [exercises, setExercises] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    instructions: "",
  });

  const token = localStorage.getItem("token"); 

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const res = await api.get("/exercises", authConfig);
        setExercises(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch exercises:", err.response?.data || err);
      }
    };

    fetchExercises();
  }, []);

  // OPEN MODAL
  const openAdd = () => {
    setEditing(null);
    setForm({ name: "", description: "", instructions: "" });
    setOpen(true);
  };

  const openEdit = (exercise) => {
    setEditing(exercise);
    setForm(exercise.attributes || { name: "", description: "", instructions: "" });
    setOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { data: form };

    try {
      if (editing) {
        await api.put(`/exercises/${editing.id}`, payload, authConfig);
      } else {
        await api.post("/exercises", payload, authConfig);
      }

      setOpen(false);
      const res = await api.get("/exercises", authConfig);
      setExercises(res.data.data || []);
    } catch (err) {
      console.error("Failed to save exercise:", err.response?.data || err);
      alert("Error saving exercise. Check console.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this exercise?")) return;
    try {
      await api.delete(`/exercises/${id}`, authConfig);
      const res = await api.get("/exercises", authConfig);
      setExercises(res.data.data || []);
    } catch (err) {
      console.error("Failed to delete exercise:", err.response?.data || err);
      alert("Error deleting exercise. Check console.");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Exercises</h1>
        <button
          onClick={openAdd}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Exercise
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Description</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {exercises.length > 0 ? (
              exercises.map((ex) => (
                <tr key={ex.id} className="border-t">
                  <td className="p-3 font-medium">{ex.attributes?.name || "N/A"}</td>
                  <td className="p-3 text-gray-500">{ex.attributes?.description || "N/A"}</td>
                  <td className="p-3 space-x-2">
                    <button onClick={() => openEdit(ex)} className="text-blue-600 flex items-center gap-1">
                      <FiEdit /> Edit
                    </button>
                    <button onClick={() => handleDelete(ex.id)} className="text-red-600 flex items-center gap-1">
                      <FiTrash2 /> Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-500">
                  No exercises found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center overflow-auto">
          <div className="bg-white w-full max-w-md rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">
              {editing ? "Edit Exercise" : "Add Exercise"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                required
                placeholder="Exercise name"
                className="w-full border p-2 rounded"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <textarea
                placeholder="Description"
                className="w-full border p-2 rounded"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />

              <textarea
                placeholder="Instructions"
                className="w-full border p-2 rounded"
                value={form.instructions}
                onChange={(e) => setForm({ ...form, instructions: e.target.value })}
              />

              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 border rounded">
                  Cancel
                </button>
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Exercise;
