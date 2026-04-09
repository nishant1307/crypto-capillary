import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MyAssets from './pages/MyAssets';
import Compliance from './pages/Compliance';
import Settings from './pages/Settings';
import Banking from './pages/Banking';
import Marketplace from './pages/Marketplace';
import RMConsole from './pages/RMConsole';

export default function App() {
  const [user, setUser] = useState(null); // { name: string, role: 'admin' | 'investor' }

  const handleLogin = (username) => {
    const role = username.toLowerCase().includes('rm') || username.toLowerCase() === 'admin' ? 'admin' : 'investor';
    setUser({ name: username, role });
  };

  const handleLogout = () => setUser(null);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route
          path="/login"
          element={
            !user ? (
              <Login onLogin={handleLogin} />
            ) : user.role === 'admin' ? (
              <Navigate to="/rm-console" replace />
            ) : (
              <Navigate to="/dashboard" replace />
            )
          }
        />

        {/* RM Routes */}
        <Route
          path="/rm-console"
          element={
            user && user.role === 'admin' ? (
              <RMConsole onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Investor Routes */}
        <Route
          path="/dashboard/*"
          element={
            user && user.role === 'investor' ? (
              <Layout onLogout={handleLogout} user={user}>
                <Routes>
                  <Route index element={<Dashboard />} />
                  <Route path="marketplace" element={<Marketplace />} />
                  <Route path="my-assets" element={<MyAssets />} />
                  <Route path="compliance" element={<Compliance />} />
                  <Route path="banking" element={<Banking />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
