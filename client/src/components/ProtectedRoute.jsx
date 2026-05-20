import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { profile } = useSelector((state) => state.auth);

  if (!profile) {
    // Agar user logged in nahi hai, toh login page par bhej dein
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;