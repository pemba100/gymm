import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated, getUserRole } from "../utils/auth";

const ProtectedRoutes = ({ children, allowedRoles }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/auth/login" />;
  }

  const role = getUserRole();
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/auth/login" />; 
  }

  return children;
};

export default ProtectedRoutes;
