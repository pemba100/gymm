import React from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import Dashboard from "../pages/admin/Dashboard";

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
    </Routes>
  );
};

export default AdminRoute;
