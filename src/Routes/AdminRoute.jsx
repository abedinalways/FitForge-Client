import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { Navigate, useLocation } from 'react-router';

const AdminRoute = ({ children }) => {
  const { user, jwtToken, loading, isAdmin } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <>
        <span className="loading loading-spinner text-primary"></span>
        <span className="loading loading-spinner text-secondary"></span>
        <span className="loading loading-spinner text-accent"></span>
        <span className="loading loading-spinner text-neutral"></span>
        <span className="loading loading-spinner text-info"></span>
        <span className="loading loading-spinner text-success"></span>
        <span className="loading loading-spinner text-warning"></span>
        <span className="loading loading-spinner text-error"></span>
      </>
    );
  }

  if (!user || !jwtToken) {
    
    return <Navigate to="/login" state={{ from: location.pathname }} />;
  }

  if (!isAdmin) {
    
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default AdminRoute;
