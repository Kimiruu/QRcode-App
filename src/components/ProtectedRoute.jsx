import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { auth } from "../firebase";

export default function ProtectedRoute({ children }) {
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  const location = useLocation();

  if (!isAdmin || !auth.currentUser) {
    return <Navigate to="/logadmin" replace state={{ from: location.pathname }} />;
  }

  return children;
}