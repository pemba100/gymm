import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import {
  FiEdit,
  FiTrash2,
  FiLogOut,
  FiHome,
  FiTarget,
  FiList,
  FiX,
  FiPlus,
  FiUsers,
} from "react-icons/fi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

const Dashboard = () => {
  const [exercises, setExercises] = useState([]);
  const [muscleGroups, setMuscleGroups] = useState([]);
  const [routines, setRoutines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [adminName, setAdminName] = useState("");

  // MODAL
  const [modalMode, setModalMode] = useState("");
  const [currentType, setCurrentType] = useState("");
  const [currentItem, setCurrentItem] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    instruction: "",
    sets: "",
    reps: "",
  });

  const token = localStorage.getItem("token");
  const authHeader = {
    headers: { Authorization: `Bearer ${token}` },
  };

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [ex, mg, rt] = await Promise.all([
          api.get("/exercises", authHeader),
          api.get("/musclegroups", authHeader),
          api.get("/routines", authHeader),
        ]);

        setExercises(ex.data || []);
        setMuscleGroups(mg.data || []);
        setRoutines(rt.data || []);
      } catch (err) {
        console.error("Failed to fetch data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();

    const user = JSON.parse(localStorage.getItem("user"));
    setAdminName(user?.username || "Admin");
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  // DELETE ITEM
  const handleDelete = async (type, id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await api.delete(`/${type}/${id}`, authHeader);

      if (type === "exercises")
        setExercises((prev) => prev.filter((i) => i.id !== id));
      if (type === "musclegroups")
        setMuscleGroups((prev) => prev.filter((i) => i.id !== id));
      if (type === "routines")
        setRoutines((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      console.error("Failed to delete item:", err);
    }
  };

  // OPEN MODAL ADD
  const openAdd = (type) => {
    setModalMode("add");
    setCurrentType(type);
    setCurrentItem(null);
    setFormData({
      name: "",
      description: "",
      instruction: "",
      sets: "",
      reps: "",
    });
  };

  // OPEN MODAL EDIT
  const openEdit = (type, item) => {
    setModalMode("edit");
    setCurrentType(type);
    setCurrentItem(item);
    setFormData({
      name: item.name || "",
      description: item.description || "",
      instruction: item.instruction || "",
      sets: item.sets || "",
      reps: item.reps || "",
    });
  };

  // SUBMIT ADD/EDIT
  const handleSubmit = async () => {
    try {
      if (modalMode === "add") {
        const res = await api.post(
          `/${currentType}`,
          currentType === "exercises"
            ? {
                name: formData.name,
                description: formData.description,
                instruction: formData.instruction,
              }
            : currentType === "routines"
            ? {
                name: formData.name,
                sets: Number(formData.sets),
                reps: Number(formData.reps),
              }
            : {
                name: formData.name,
                description: formData.description,
              },
          authHeader
        );

        const created = res.data;

        if (currentType === "exercises") setExercises((prev) => [...prev, created]);
        if (currentType === "musclegroups") setMuscleGroups((prev) => [...prev, created]);
        if (currentType === "routines") setRoutines((prev) => [...prev, created]);
      }

      if (modalMode === "edit" && currentItem) {
        const res = await api.put(
          `/${currentType}/${currentItem.id}`,
          currentType === "exercises"
            ? {
                name: formData.name,
                description: formData.description,
                instruction: formData.instruction,
              }
            : currentType === "routines"
            ? {
                name: formData.name,
                sets: Number(formData.sets),
                reps: Number(formData.reps),
              }
            : {
                name: formData.name,
                description: formData.description,
              },
          authHeader
        );

        const updated = res.data;

        if (currentType === "exercises")
          setExercises((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
        if (currentType === "musclegroups")
          setMuscleGroups((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
        if (currentType === "routines")
          setRoutines((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
      }
    } catch (err) {
      console.error("Failed to save item:", err);
    } finally {
      setModalMode("");
      setCurrentItem(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <AiOutlineLoading3Quarters className="animate-spin text-4xl" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white shadow-lg p-6 flex flex-col">
        <h2 className="text-2xl font-bold text-indigo-600 mb-8">
          Admin Panel
        </h2>

        <nav className="flex flex-col gap-2 flex-1">
          <SidebarBtn
            icon={<FiHome />}
            text="Dashboard"
            active={activeTab === "dashboard"}
            onClick={() => setActiveTab("dashboard")}
          />
          <SidebarBtn
            icon={<FiTarget />}
            text="Exercises"
            active={activeTab === "exercises"}
            onClick={() => setActiveTab("exercises")}
          />
          <SidebarBtn
            icon={<FiTarget />}
            text="Muscle Groups"
            active={activeTab === "muscleGroups"}
            onClick={() => setActiveTab("muscleGroups")}
          />
          <SidebarBtn
            icon={<FiList />}
            text="Routines"
            active={activeTab === "routines"}
            onClick={() => setActiveTab("routines")}
          />

          {/* Navigate to Users page */}
          <SidebarBtn icon={<FiUsers />} text="Users" to="/admin/users" />
        </nav>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white p-2 rounded flex items-center gap-2 justify-center"
        >
          <FiLogOut /> Logout
        </button>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-semibold mb-6">Welcome Admin, {adminName} 👋</h1>

        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Exercises" value={exercises.length} />
            <StatCard title="Muscle Groups" value={muscleGroups.length} />
            <StatCard title="Routines" value={routines.length} />
          </div>
        )}

        {activeTab === "exercises" && (
          <DataTable
            title="Exercises"
            data={exercises}
            showDescription
            showInstruction
            onAdd={() => openAdd("exercises")}
            onEdit={(i) => openEdit("exercises", i)}
            onDelete={(id) => handleDelete("exercises", id)}
          />
        )}

        {activeTab === "muscleGroups" && (
          <DataTable
            title="Muscle Groups"
            data={muscleGroups}
            showDescription
            onAdd={() => openAdd("musclegroups")}
            onEdit={(i) => openEdit("musclegroups", i)}
            onDelete={(id) => handleDelete("musclegroups", id)}
          />
        )}

        {activeTab === "routines" && (
          <DataTable
            title="Routines"
            data={routines}
            showRoutine
            onAdd={() => openAdd("routines")}
            onEdit={(i) => openEdit("routines", i)}
            onDelete={(id) => handleDelete("routines", id)}
          />
        )}
      </main>

      {/* MODAL */}
      {modalMode && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-96">
            <div className="flex justify-between mb-4">
              <h2 className="text-xl font-semibold capitalize">
                {modalMode} {currentType}
              </h2>
              <FiX className="cursor-pointer" onClick={() => setModalMode("")} />
            </div>

            <input
              className="border p-2 w-full mb-3"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />

            {(currentType === "exercises" || currentType === "musclegroups") && (
              <textarea
                className="border p-2 w-full mb-3"
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            )}

            {currentType === "exercises" && (
              <textarea
                className="border p-2 w-full mb-3"
                placeholder="Instruction"
                value={formData.instruction}
                onChange={(e) => setFormData({ ...formData, instruction: e.target.value })}
              />
            )}

            {currentType === "routines" && (
              <>
                <input
                  className="border p-2 w-full mb-3 text-center"
                  type="number"
                  placeholder="Sets"
                  value={formData.sets}
                  onChange={(e) => setFormData({ ...formData, sets: e.target.value })}
                />
                <input
                  className="border p-2 w-full mb-4 text-center"
                  type="number"
                  placeholder="Reps"
                  value={formData.reps}
                  onChange={(e) => setFormData({ ...formData, reps: e.target.value })}
                />
              </>
            )}

            <button
              onClick={handleSubmit}
              className="bg-indigo-600 text-white w-full p-2 rounded"
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* COMPONENTS */

const SidebarBtn = ({ icon, text, active, onClick, to }) => {
  if (to) {
    return (
      <Link
        to={to}
        className={`flex items-center gap-2 p-2 rounded ${
          active ? "bg-indigo-100 font-semibold" : "hover:bg-indigo-50"
        }`}
      >
        {icon} {text}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 p-2 rounded ${
        active ? "bg-indigo-100 font-semibold" : "hover:bg-indigo-50"
      }`}
    >
      {icon} {text}
    </button>
  );
};

const StatCard = ({ title, value }) => (
  <div className="bg-white p-6 rounded-xl shadow">
    <p className="text-gray-500">{title}</p>
    <p className="text-3xl font-bold">{value}</p>
  </div>
);

const DataTable = ({ title, data, showDescription, showInstruction, showRoutine, onAdd, onEdit, onDelete }) => (
  <div className="bg-white p-6 rounded-xl shadow mt-6">
    <div className="flex justify-between mb-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      <button onClick={onAdd} className="flex items-center gap-2 bg-indigo-600 text-white px-3 py-1 rounded">
        <FiPlus /> Add
      </button>
    </div>

    <table className="w-full">
      <thead>
        <tr className="bg-gray-50 border-b">
          <th className="p-3 text-left">Name</th>
          {showDescription && <th className="p-3 text-left">Description</th>}
          {showInstruction && <th className="p-3 text-left">Instruction</th>}
          {showRoutine && (
            <>
              <th className="p-3 text-center">Sets</th>
              <th className="p-3 text-center">Reps</th>
            </>
          )}
          <th className="p-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.length ? (
          data.map((item) => (
            <tr key={item.id} className="border-b">
              <td className="p-3">{item.name}</td>
              {showDescription && <td className="p-3">{item.description || "—"}</td>}
              {showInstruction && <td className="p-3">{item.instruction || "—"}</td>}
              {showRoutine && (
                <>
                  <td className="p-3 text-center">{item.sets}</td>
                  <td className="p-3 text-center">{item.reps}</td>
                </>
              )}
              <td className="p-3 flex gap-3">
                <FiEdit className="cursor-pointer text-blue-600" onClick={() => onEdit(item)} />
                <FiTrash2 className="cursor-pointer text-red-600" onClick={() => onDelete(item.id)} />
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={6} className="text-center p-4 text-gray-500">
              No data found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

export default Dashboard;
