import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export default function Home() {
  return <Navigate to="/platform/dashboard" replace />;
}
