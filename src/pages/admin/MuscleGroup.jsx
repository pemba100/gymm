// import { useEffect, useState } from "react";
// import api from "../../services/api";

// const MuscleGroup = () => {
//   const [groups, setGroups] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [editing, setEditing] = useState(null);

//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//   });

//   // FETCH MUSCLE GROUPS
//   useEffect(() => {
//     const fetchGroups = async () => {
//       try {
//         const res = await api.get("/musclegroups");
//         setGroups(res.data || []);
//       } catch (err) {
//         console.error("Failed to fetch muscle groups:", err);
//       }
//     };

//     fetchGroups();
//   }, []);

//   const openAdd = () => {
//     setEditing(null);
//     setForm({ name: "", description: "" });
//     setOpen(true);
//   };

//   const openEdit = (group) => {
//     setEditing(group);
//     setForm(group.attributes || { name: "", description: "" });
//     setOpen(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const payload = { data: form };

//     try {
//       if (editing) {
//         await api.put(`/musclegroups/${editing.id}`, payload);
//       } else {
//         await api.post("/musclegroups", payload);
//       }

//       setOpen(false);
//       const res = await api.get("/musclegroups");
//       setGroups(res.data.data || []);
//     } catch (err) {
//       console.error("Failed to save muscle group:", err);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this muscle group?")) return;
//     try {
//       await api.delete(`/musclegroups/${id}`);
//       const res = await api.get("/musclegroups");
//       setGroups(res.data|| []);
//     } catch (err) {
//       console.error("Failed to delete muscle group:", err);
//     }
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold">Muscle Groups</h1>
//         <button
//           onClick={openAdd}
//           className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
//         >
//           + Add Muscle Group
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-gray-100 text-left">
//             <tr>
//               <th className="p-3">Name</th>
//               <th className="p-3">Description</th>
//               <th className="p-3">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {groups.length > 0 ? (
//               groups.map((mg) => (
//                 <tr key={mg.id} className="border-t">
//                   <td className="p-3 font-medium">{mg.attributes?.name || "N/A"}</td>
//                   <td className="p-3 text-gray-500">{mg.attributes?.description || "N/A"}</td>
//                   <td className="p-3 space-x-2">
//                     <button onClick={() => openEdit(mg)} className="text-blue-600">
//                       Edit
//                     </button>
//                     <button onClick={() => handleDelete(mg.id)} className="text-red-600">
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="3" className="p-4 text-center text-gray-500">
//                   No muscle groups found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {open && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center overflow-auto">
//           <div className="bg-white w-full max-w-md rounded-xl p-6">
//             <h2 className="text-xl font-bold mb-4">
//               {editing ? "Edit Muscle Group" : "Add Muscle Group"}
//             </h2>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               <input
//                 required
//                 placeholder="Muscle group name"
//                 className="w-full border p-2 rounded"
//                 value={form.name}
//                 onChange={(e) => setForm({ ...form, name: e.target.value })}
//               />

//               <textarea
//                 placeholder="Description"
//                 className="w-full border p-2 rounded"
//                 value={form.description}
//                 onChange={(e) => setForm({ ...form, description: e.target.value })}
//               />

//               <div className="flex justify-end gap-3">
//                 <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 border rounded">
//                   Cancel
//                 </button>
//                 <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">
//                   Save
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MuscleGroup;

import { useEffect, useState } from "react";
import api from "../../services/api";

const MuscleGroup = () => {
  const [groups, setGroups] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
  });

 
    useEffect(() => {
    const fetchGroups = async () => {
      try {
        const res = await api.get("/musclegroups");
console.log("API RESPONSE 👉", res.data);

        setGroups(res.data || []);
      } catch (err) {
        console.error("Failed to fetch muscle groups:", err);
      }
    };

    fetchGroups();
  }, []);
  const fetchGroups = async () => {
    try {
      const res = await api.get("/musclegroups");
      setGroups(res.data || []);
    } catch (err) {
      console.error("Failed to fetch muscle groups:", err);
    }
  };

  const openAdd = () => {
    setEditing(null);
    setForm({ name: "", description: "" });
    setOpen(true);
  };

  const openEdit = (group) => {
    setEditing(group);
    setForm({
      name: group.name,
      description: group.description,
    });
    setOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        await api.put(`/musclegroups/${editing.id}`, form);
      } else {
        await api.post("/musclegroups", form);
      }

      setOpen(false);
      fetchGroups();
    } catch (err) {
      console.error("Failed to save muscle group:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this muscle group?")) return;

    try {
      await api.delete(`/musclegroups/${id}`);
      fetchGroups();
    } catch (err) {
      console.error("Failed to delete muscle group:", err);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Muscle Groups</h1>
        <button
          onClick={openAdd}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Muscle Group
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
            {groups.length > 0 ? (
              groups.map((mg) => (
                <tr key={mg.id} className="border-t">
                  <td className="p-3 font-medium">{mg.name}</td>
                  <td className="p-3 text-gray-500">
                    {mg.description || "N/A"}
                  </td>
                  <td className="p-3 space-x-2">
                    <button
                      onClick={() => openEdit(mg)}
                      className="text-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(mg.id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-500">
                  No muscle groups found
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
              {editing ? "Edit Muscle Group" : "Add Muscle Group"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                required
                placeholder="Muscle group name"
                className="w-full border p-2 rounded"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <textarea
                placeholder="Description"
                className="w-full border p-2 rounded"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              <div className="flex justify-end gap-3">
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

export default MuscleGroup;
