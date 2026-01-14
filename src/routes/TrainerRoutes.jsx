import React from "react";
import { Routes, Route } from "react-router-dom";
    import ProtectedRoutes from "./ProtectedRoutes";
import Dashboard from "../pages/trainer/Dashboard";

const TrainerRoute = () => {
  return (
    <Routes>
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoutes allowedRoles={["TRAINER"]}>
            <Dashboard />
          </ProtectedRoutes>
        } 
      />
    </Routes>
  );
};

export default TrainerRoute;
