import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Activity, Lightbulb, Globe, CreditCard,
  BarChart3, Settings, Trophy, LogOut, Zap, X, Menu
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useState } from 'react';

const NAV_ITEMS = [
  { to: '/dashboard',  icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/activity',   icon: Activity,        label: 'Activity Tracker' },
  { to: '/ai',         icon: Lightbulb,       label: 'AI Insights' },
  { to: '/globe',      icon: Globe,           label: '3D Visualization' },
  { to: '/credits',    icon: CreditCard,      label: 'Carbon Credits' },
  { to: '/reports',    icon: BarChart3,       label: 'Reports' },
  { to: '/leaderboard',icon: Trophy,          label: 'Leaderboard' },
  { to: '/settings',   icon: Settings,        label: 'Settings' },
];

export default function Sidebar({ mobile = false, onClose }) {
  const { logout, user } = useAuth();
  const { credits } = useApp();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div style={{
      width: mobile ? '100%' : '240px',
      minWidth: mobile ? undefined : '240px',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 16px',
      background: 'rgba(2,4,8,0.95)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      position: 'relative',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '10px',
            background: 'linear-gradient(135deg, #00ff88, #00d4ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Zap size={20} color="#000" fill="#000" />
          </div>
          <div>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 16, color: '#f0f4f8' }}>CarbonTrack</div>
            <div style={{ fontSize: 10, color: '#00ff88', fontWeight: 600 }}>AI Platform</div>
          </div>
        </div>
        {mobile && (
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#8892a4', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        )}
      </div>

      {/* User info */}
      <div className="glass" style={{ padding: '12px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'linear-gradient(135deg, #00ff88, #00d4ff)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: 14, color: '#000', flexShrink: 0
        }}>
          {(user?.displayName || user?.email || 'U')[0].toUpperCase()}
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#f0f4f8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user?.displayName || 'User'}
          </div>
          <div style={{ fontSize: 11, color: '#00ff88', fontWeight: 600 }}>⚡ {credits} Credits</div>
        </div>
      </div>

      {/* Nav links */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} onClick={mobile ? onClose : undefined}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <button onClick={handleLogout} className="sidebar-link" style={{ marginTop: '8px', color: '#f87171', width: '100%' }}>
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </div>
  );
}

export function MobileSidebarToggle({ onClick }) {
  return (
    <button onClick={onClick} style={{
      background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)',
      borderRadius: '10px', padding: '8px', cursor: 'pointer', color: '#00ff88',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <Menu size={20} />
    </button>
  );
}
