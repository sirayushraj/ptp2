import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useData } from '../../context';

interface ProtectedRouteProps {
  children: React.ReactElement;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { state } = useData();
  const location = useLocation();

  if (!state.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If user is authenticated but hasn't completed onboarding and is not on the onboarding page
  if (state.isAuthenticated && !state.userProfile.hasCompletedOnboarding && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />;
  }

  // If user has completed onboarding but is on the onboarding page, redirect to dashboard
  if (state.isAuthenticated && state.userProfile.hasCompletedOnboarding && location.pathname === '/onboarding') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;