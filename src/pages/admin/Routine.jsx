import { useEffect, useState } from "react";
import api from "../../services/api";

const Routine = () => {
  const [routines, setRoutines] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    name: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/routines");
        setRoutines(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch routines:", err);
      }
    };

    fetchData();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ name: "" });
    setOpen(true);
  };

  const openEdit = (routine) => {
    setEditing(routine);
    setForm({ name: routine.attributes?.name || "" });
    setOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      data: {
        name: form.name,
      },
    };

    try {
      if (editing) {
        await api.put(`/routines/${editing.id}`, payload);
      } else {
        await api.post("/routines", payload);
      }

      setOpen(false);
      // Refetch routines
      const res = await api.get("/routines");
      setRoutines(res.data.data || []);
    } catch (err) {
      console.error("Failed to save routine:", err);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this routine?")) return;
    try {
      await api.delete(`/routines/${id}`);
      // Refetch routines
      const res = await api.get("/routines");
      setRoutines(res.data.data || []);
    } catch (err) {
      console.error("Failed to delete routine:", err);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Routines</h1>
        <button
          onClick={openAdd}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Routine
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {routines.length > 0 ? (
              routines.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="p-3 font-medium">{r.attributes?.name || "N/A"}</td>
                  <td className="p-3 space-x-2">
                    <button
                      onClick={() => openEdit(r)}
                      className="text-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="p-4 text-center text-gray-500">
                  No routines found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center overflow-auto">
          <div className="bg-white w-full max-w-xl rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">
              {editing ? "Edit Routine" : "Add Routine"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                required
                placeholder="Routine Name"
                className="w-full border p-2 rounded"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-4 py-2 rounded"
                >
                  Save Routine
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Routine;
