import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './context/AuthContext';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ActivityTracker from './pages/ActivityTracker';
import AIInsights from './pages/AIInsights';
import GlobeView from './pages/GlobeView';
import CarbonCredits from './pages/CarbonCredits';
import Reports from './pages/Reports';
import Leaderboard from './pages/Leaderboard';
import Settings from './pages/Settings';

// Protected route wrapper
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

// Full-page layout with collapsible sidebar
function AppShell({ children }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar: visible on md+ screens */}
      <div className="desktop-sidebar">
        <Sidebar />
      </div>
      {/* Main area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflowX: 'hidden' }}>
        {/* Mobile-only top nav */}
        <Navbar />
        <main className="main-content bg-grid" style={{ flex: 1 }}>
          {children}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(10,15,20,0.95)',
            color: '#f0f4f8',
            border: '1px solid rgba(0,255,136,0.2)',
            borderRadius: '12px',
            fontSize: '14px',
            backdropFilter: 'blur(20px)',
          },
          success: { iconTheme: { primary: '#00ff88', secondary: '#000' } },
          error:   { iconTheme: { primary: '#f87171', secondary: '#fff' } },
        }}
      />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard"   element={<ProtectedRoute><AppShell><Dashboard /></AppShell></ProtectedRoute>} />
          <Route path="/activity"    element={<ProtectedRoute><AppShell><ActivityTracker /></AppShell></ProtectedRoute>} />
          <Route path="/ai"          element={<ProtectedRoute><AppShell><AIInsights /></AppShell></ProtectedRoute>} />
          <Route path="/globe"       element={<ProtectedRoute><AppShell><GlobeView /></AppShell></ProtectedRoute>} />
          <Route path="/credits"     element={<ProtectedRoute><AppShell><CarbonCredits /></AppShell></ProtectedRoute>} />
          <Route path="/reports"     element={<ProtectedRoute><AppShell><Reports /></AppShell></ProtectedRoute>} />
          <Route path="/leaderboard" element={<ProtectedRoute><AppShell><Leaderboard /></AppShell></ProtectedRoute>} />
          <Route path="/settings"    element={<ProtectedRoute><AppShell><Settings /></AppShell></ProtectedRoute>} />
          <Route path="*"            element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}
