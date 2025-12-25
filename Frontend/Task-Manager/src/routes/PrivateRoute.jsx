import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import Loader from "../components/Loader/loader";

const PrivateRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem("token");
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserRole = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
        const role = response.data.role; 
        setUserRole(role);
      } catch (err) {
        console.error("Failed to fetch user role", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserRole();
  }, [token]);

  if (!token) {
    return (
      <Navigate to="/login" replace />
    );
  }

  if (loading) {
    return (
      <Loader />
    );
  }

  if (allowedRoles.includes(userRole)) {
    return <Outlet />;
  } else {
    return <Navigate to="/unauthorized" replace />;
  }
};

export default PrivateRoute;
