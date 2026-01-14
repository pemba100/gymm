import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PublicRoutes from "./routes/PublicRoutes";
import MemberRoute from "./routes/MemberRoutes";
import TrainerRoute from "./routes/TrainerRoutes";
import AdminRoute from "./routes/AdminRoutes";
import { getUserRole, isAuthenticated } from "./utils/auth"; 

const App = () => {
  const role = getUserRole(); // USER, TRAINER, ADMIn
  const authenticated = isAuthenticated();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<PublicRoutes />} />

        {authenticated && role === "USER" && (
          <Route path="/member/*" element={<MemberRoute />} />
        )}
        {authenticated && role === "TRAINER" && (
          <Route path="/trainer/*" element={<TrainerRoute />} />
        )}
        {authenticated && role === "ADMIN" && (
          <Route path="/admin/*" element={<AdminRoute />} />
        )}

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
