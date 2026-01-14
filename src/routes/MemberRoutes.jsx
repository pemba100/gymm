import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/member/Dashboard";
import ProtectedRoutes from "./ProtectedRoutes";

const MemberRoute = () => {
  return (
    <Routes>
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoutes allowedRoles={["USER"]}>
            <Dashboard />
          </ProtectedRoutes>
        } 
      />
    </Routes>
  );
};

export default MemberRoute;
