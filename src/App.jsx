import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

// Pages & Layout
import Layout from "./components/Layout/layout.jsx";
import Landing from "./pages/Landing.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import Logout from "./pages/Logout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import DocumentEdit from "./pages/DocumentEdit.jsx";
import Creator from "./pages/Creator.jsx";
import Verify from "./pages/Verify.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>

        {/* Home */}
        <Route index element={<Landing />} />

        {/* Auth pages */}
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password/:token" element={<ResetPassword />} />
        <Route path="verify-email" element={<Verify />} />

        {/*  DEV MODE: No route protection anywhere */}
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="creator" element={<Creator />} />
        <Route path="logout" element={<Logout />} />
        <Route path="documents/:id/edit" element={<DocumentEdit />} />
        <Route path="projects/:id" element={<Dashboard />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    </Routes>
  );
}
