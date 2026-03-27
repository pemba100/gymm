import { useEffect, useState } from "react";
import { getAllUsers, updateUserRole } from "../../services/adminUserApi";
import { Navigate, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiUsers } from "react-icons/fi";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const loggedUser = JSON.parse(localStorage.getItem("user"));

  if (!loggedUser || loggedUser.role !== "ADMIN") {
    return <Navigate to="/" />;
  }

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load users");
    }
  };

  const handleRoleChange = async (id, role) => {
    try {
      await updateUserRole(id, role);
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, role } : u))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update role");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-slate-200 rounded-lg">
          <FiUsers className="text-xl text-slate-700" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            User Management
          </h1>
          <p className="text-sm text-slate-500">
            Manage user roles and permissions
          </p>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="p-4 text-left font-medium">ID</th>
                <th className="p-4 text-left font-medium">Name</th>
                <th className="p-4 text-left font-medium">Email</th>
                <th className="p-4 text-left font-medium">Role</th>
                <th className="p-4 text-left font-medium">Update Role</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u) => (
                <tr
                  key={u.id}
                  className="border-t hover:bg-slate-50 transition"
                >
                  <td className="p-4 text-slate-600">{u.id}</td>
                  <td className="p-4 font-medium text-slate-800">
                    {u.fullName}
                  </td>
                  <td className="p-4 text-slate-500">{u.email}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold
                        ${
                          u.role === "ADMIN"
                            ? "bg-red-100 text-red-700"
                            : u.role === "TRAINER"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                    >
                      {u.role}
                    </span>
                  </td>

                  <td className="p-4">
                    <select
                      value={u.role}
                      onChange={(e) =>
                        handleRoleChange(u.id, e.target.value)
                      }
                      className="border border-slate-300 rounded-lg px-3 py-2 text-sm
                                 bg-white focus:outline-none focus:ring-2
                                 focus:ring-slate-400 focus:border-slate-400"
                    >
                      <option value="USER">USER</option>
                      <option value="TRAINER">TRAINER</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

     {/* Footer Back Button */}
<div className="mt-10 flex justify-start">
  <button
    onClick={() => navigate("/admin/dashboard")}
    className="
      flex items-center gap-3
      px-4 py-2
      rounded-lg
      bg-slate-200 text-slate-700
      hover:bg-slate-300 hover:text-slate-900
      transition-all duration-200
      cursor-pointer
      shadow-sm hover:shadow
      active:scale-95
    "
  >
    <FiArrowLeft className="text-2xl" />
    <span className="text-sm font-medium">
      Back to Dashboard
    </span>
  </button>
</div>

    </div>
  );
}
