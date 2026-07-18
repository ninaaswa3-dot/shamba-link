import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export default function Home() {
  const userRole = useAppStore((state) => state.userRole);

  if (userRole === 'farmer') {
    return <Navigate to="/platform/farmer" replace />;
  }
  if (userRole === 'b2b_buyer') {
    return <Navigate to="/platform/b2b" replace />;
  }
  if (userRole === 'sandbox') {
    return <Navigate to="/platform/sandbox" replace />;
  }
  return <Navigate to="/platform/catalog" replace />;
}
