import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { UserContext } from "../context/userContext";
import Loader from "../components/Loader";

const PublicRoute = () => {
  const { user, loading } = useContext(UserContext);

  if (loading) return <Loader />;

  if (user) {
    if (user.role === "admin") return <Navigate to="/admin/dashboard" replace />;
    if (user.role === "user") return <Navigate to="/user/dashboard" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
