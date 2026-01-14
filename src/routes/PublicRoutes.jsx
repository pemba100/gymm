import React from "react";
import Homeinterface from "../pages/Landing/Homeinterface";
import {  Routes, Route } from "react-router-dom";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";
import Dashboard from "../pages/member/Dashboard";

const PublicRoutes = () => {
  return (
    <>
    
        <Routes>
          <Route path="/" element={<Homeinterface />} />
          <Route path="/auth/login" element={<Login/>} />
          <Route path="/auth/register" element={<Register/>} />
          <Route path="/dashboard" element={<Dashboard/>}/>
        </Routes>

    </>
  );
};

export default PublicRoutes;
