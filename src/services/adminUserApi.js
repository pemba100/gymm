import API from "./api"

export const getAllUsers = () => API.get("/admin/users");

export const updateUserRole = (id, role) =>
  API.put(`/admin/users/${id}/role?role=${role}`);
