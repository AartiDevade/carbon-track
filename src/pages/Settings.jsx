import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/ui/GlassCard';
import { Sun, Moon, User, Bell, Shield, Trash2, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Settings() {
  const { darkMode, setDarkMode, activities } = useApp();
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
  });
  const [notifications, setNotifications] = useState({ weekly: true, tips: true, goals: false });

  const handleSaveProfile = () => {
    toast.success('Profile updated! ✅');
  };

  const handleThemeToggle = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('light-mode', darkMode);
    toast.success(`Switched to ${darkMode ? 'Light' : 'Dark'} mode`);
  };

  const handleClearData = () => {
    if (confirm('Clear all logged activities? This cannot be undone.')) {
      localStorage.removeItem('ct_activities');
      window.location.reload();
    }
  };

  const Toggle = ({ value, onChange }) => (
    <button onClick={() => onChange(!value)}
      style={{ width: 48, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer', position: 'relative',
        background: value ? 'linear-gradient(135deg,#00ff88,#00d4ff)' : 'rgba(255,255,255,0.1)', transition: 'background 0.3s' }}>
      <div style={{ position: 'absolute', top: 3, left: value ? 25 : 3, width: 20, height: 20, borderRadius: '50%',
        background: '#fff', transition: 'left 0.3s', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }} />
    </button>
  );

  const Section = ({ title, icon: Icon, children }) => (
    <GlassCard style={{ padding: 24, marginBottom: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(0,255,136,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={18} color="#00ff88" />
        </div>
        <h2 style={{ fontSize: 16, fontWeight: 700 }}>{title}</h2>
      </div>
      {children}
    </GlassCard>
  );

  const Row = ({ label, desc, control }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0',
      borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#f0f4f8' }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: '#8892a4', marginTop: 2 }}>{desc}</div>}
      </div>
      {control}
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Space Grotesk', marginBottom: 4 }}>
          ⚙️ <span className="gradient-text">Settings</span>
        </h1>
        <p style={{ color: '#8892a4', fontSize: 14 }}>Manage your profile, preferences, and data</p>
      </div>

      {/* Profile */}
      <Section title="Profile" icon={User}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ fontSize: 12, color: '#8892a4', fontWeight: 600, display: 'block', marginBottom: 6 }}>DISPLAY NAME</label>
            <input className="input-field" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} placeholder="Your name" />
          </div>
          <div>
            <label style={{ fontSize: 12, color: '#8892a4', fontWeight: 600, display: 'block', marginBottom: 6 }}>EMAIL</label>
            <input className="input-field" value={profile.email} disabled style={{ opacity: 0.6 }} />
          </div>
        </div>
        <button className="btn-primary" onClick={handleSaveProfile} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, padding: '10px 20px' }}>
          <Save size={15} /> Save Changes
        </button>
      </Section>

      {/* Appearance */}
      <Section title="Appearance" icon={darkMode ? Moon : Sun}>
        <Row
          label="Dark Mode"
          desc="Toggle between dark and light theme"
          control={<Toggle value={darkMode} onChange={handleThemeToggle} />}
        />
      </Section>

      {/* Notifications */}
      <Section title="Notifications" icon={Bell}>
        <Row label="Weekly Summary" desc="Get a weekly emission report"
          control={<Toggle value={notifications.weekly} onChange={v => setNotifications(p => ({ ...p, weekly: v }))} />} />
        <Row label="AI Tips" desc="Receive personalized reduction tips"
          control={<Toggle value={notifications.tips} onChange={v => setNotifications(p => ({ ...p, tips: v }))} />} />
        <Row label="Goal Reminders" desc="Reminders for your carbon goals"
          control={<Toggle value={notifications.goals} onChange={v => setNotifications(p => ({ ...p, goals: v }))} />} />
      </Section>

      {/* Data & Privacy */}
      <Section title="Data & Privacy" icon={Shield}>
        <Row
          label="Total Activities"
          desc={`${activities.length} activities logged in your account`}
          control={<span className="badge badge-green">{activities.length}</span>}
        />
        <Row
          label="Clear Activity Data"
          desc="Permanently delete all logged activities"
          control={
            <button onClick={handleClearData}
              style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.1)',
                color: '#f87171', cursor: 'pointer', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Trash2 size={13} /> Clear
            </button>
          }
        />
      </Section>

      {/* App Info */}
      <GlassCard style={{ padding: 24, textAlign: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 10 }}>🌿</div>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>CarbonTrack AI</div>
        <div style={{ color: '#8892a4', fontSize: 13 }}>Version 1.0.0 • Built for a greener future</div>
        <div style={{ marginTop: 10, fontSize: 12, color: '#8892a4' }}>
          Made with ❤️ using React, Three.js, Firebase & Recharts
        </div>
      </GlassCard>
    </motion.div>
  );
}
