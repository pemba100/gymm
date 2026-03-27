import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import Dashboard from "../pages/admin/Dashboard";
import AdminUsers from "../pages/admin/AdminUsers"; // import it

const AdminRoute = () => {
  return (
    <Routes>
      <Route 
        path="dashboard" 
        element={
          <ProtectedRoutes allowedRoles={["ADMIN"]}>
            <Dashboard />
          </ProtectedRoutes>
        } 
      />
      <Route 
        path="users" 
        element={
          <ProtectedRoutes allowedRoles={["ADMIN"]}>
            <AdminUsers />
          </ProtectedRoutes>
        } 
      />
    </Routes>
  );
};

export default AdminRoute;
