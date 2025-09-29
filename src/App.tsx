import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { AuthProvider } from './contexts/AuthContext';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-emerald-50">
        <Login />
        <Dashboard />
      </div>
    </AuthProvider>
  );
}

export default App;