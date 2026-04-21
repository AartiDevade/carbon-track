import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/ui/GlassCard';
import StatCard from '../components/ui/StatCard';
import { Wallet, ShoppingCart, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const OFFSET_PACKAGES = [
  { id: 1, name: 'Seed a Tree', kg: 20, cost: 40, icon: '🌱', description: 'Plant a native tree that absorbs 20 kg CO₂/year.' },
  { id: 2, name: 'Solar Block', kg: 50, cost: 100, icon: '☀️', description: 'Fund 1 hour of community solar energy.' },
  { id: 3, name: 'Wind Credit', kg: 100, cost: 200, icon: '💨', description: 'Support a wind farm, offset 100 kg CO₂.' },
  { id: 4, name: 'Ocean Restore', kg: 200, cost: 400, icon: '🌊', description: 'Restore 1 sq meter of ocean carbon sink.' },
  { id: 5, name: 'Forest Block', kg: 500, cost: 900, icon: '🌳', description: 'Protect 500 sq meters of rainforest.' },
  { id: 6, name: 'Net Zero Day', kg: 1000, cost: 1800, icon: '🏆', description: 'Fully offset your estimated annual emissions.' },
];

const BADGES = [
  { id: 'first_log', icon: '🌱', name: 'First Step', desc: 'Log your first activity', earned: true },
  { id: 'week', icon: '🔥', name: 'Week Warrior', desc: 'Log 7 days in a row', earned: true },
  { id: 'offset', icon: '🌿', name: 'Carbon Buster', desc: 'Offset 100 kg CO₂', earned: false },
  { id: 'credits', icon: '⚡', name: 'Power Saver', desc: 'Earn 500 credits', earned: false },
  { id: 'ai', icon: '🧠', name: 'AI Achiever', desc: 'Complete an AI goal', earned: false },
  { id: 'globe', icon: '🌍', name: 'Globe Watcher', desc: 'Visit the 3D Globe page', earned: true },
];

export default function CarbonCredits() {
  const { credits, totalEmissions, offsetCarbon } = useApp();
  const [processing, setProcessing] = useState(null);
  const [purchased, setPurchased] = useState([]);

  const handleOffset = (pkg) => {
    setProcessing(pkg.id);
    setTimeout(() => {
      const success = offsetCarbon(pkg.kg);
      if (success) {
        setPurchased(p => [...p, pkg.id]);
        toast.success(`✅ Offset ${pkg.kg} kg CO₂! ${pkg.name} activated.`);
      } else {
        toast.error(`❌ Need ${pkg.cost} credits. You have ${credits}.`);
      }
      setProcessing(null);
    }, 1200);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Space Grotesk', marginBottom: 4 }}>
          Carbon <span className="gradient-text">Credits</span>
        </h1>
        <p style={{ color: '#8892a4', fontSize: 14 }}>Earn credits by reducing emissions. Offset your footprint.</p>
      </div>

      {/* Wallet Banner */}
      <div style={{ background: 'linear-gradient(135deg, rgba(0,255,136,0.12), rgba(0,212,255,0.08))',
        border: '1px solid rgba(0,255,136,0.25)', borderRadius: 20, padding: '28px 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: 'linear-gradient(135deg,#00ff88,#00d4ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="animate-pulse-glow">
            <Wallet size={30} color="#000" />
          </div>
          <div>
            <div style={{ fontSize: 13, color: '#8892a4', marginBottom: 4 }}>WALLET BALANCE</div>
            <div style={{ fontSize: 42, fontWeight: 900, color: '#00ff88', fontFamily: 'Space Grotesk', lineHeight: 1 }}>{credits.toLocaleString()}</div>
            <div style={{ fontSize: 13, color: '#8892a4' }}>Carbon Credits</div>
          </div>
        </div>
        <div style={{ fontSize: 13, color: '#8892a4', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div>🌍 Total emitted: <strong style={{ color: '#f87171' }}>{totalEmissions.toFixed(1)} kg CO₂</strong></div>
          <div>💡 +5 pts per activity logged</div>
          <div>🎯 +10 pts per AI goal set</div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 28 }}>
        <StatCard icon="⚡" label="Total Credits" value={credits} unit="pts" color="#00ff88" delay={0} />
        <StatCard icon="🏅" label="Eco Level" value={Math.floor(credits / 100) + 1} unit="LVL" color="#00d4ff" delay={0.1} />
        <StatCard icon="🌿" label="CO₂ Offset" value={purchased.length * 50} unit="kg" color="#a855f7" delay={0.2} />
      </div>

      {/* Offset Packages */}
      <GlassCard delay={0.2} style={{ padding: 24, marginBottom: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>🛒 Offset Carbon Market</h2>
        <p style={{ fontSize: 13, color: '#8892a4', marginBottom: 20 }}>Use credits to neutralize your carbon footprint via verified programs.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {OFFSET_PACKAGES.map((pkg, i) => {
            const canAfford = credits >= pkg.cost;
            const done = purchased.includes(pkg.id);
            return (
              <motion.div key={pkg.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                style={{ padding: 20, borderRadius: 14, background: done ? 'rgba(0,255,136,0.06)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${done ? 'rgba(0,255,136,0.35)' : 'rgba(255,255,255,0.07)'}`, opacity: !canAfford && !done ? 0.65 : 1 }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>{pkg.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{pkg.name}</div>
                <div style={{ fontSize: 12, color: '#8892a4', marginBottom: 12, lineHeight: 1.5 }}>{pkg.description}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <span className="badge badge-red">-{pkg.kg} kg CO₂</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#00ff88' }}>{pkg.cost} pts</span>
                </div>
                <button onClick={() => handleOffset(pkg)} disabled={!canAfford || done || processing === pkg.id}
                  className={done ? '' : canAfford ? 'btn-primary' : 'btn-ghost'}
                  style={{ width: '100%', fontSize: 13, padding: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    ...(done ? { background: 'rgba(0,255,136,0.1)', color: '#00ff88', border: '1px solid rgba(0,255,136,0.3)', borderRadius: 10, cursor: 'default', fontFamily: 'Inter', fontWeight: 600 } : {}) }}>
                  {done ? <><CheckCircle size={14} /> Offset Complete</> :
                   processing === pkg.id ? '⏳ Processing...' :
                   <><ShoppingCart size={14} /> {canAfford ? 'Offset Now' : 'Need More Credits'}</>}
                </button>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>

      {/* Badges */}
      <GlassCard delay={0.4} style={{ padding: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>🏆 Badges & Achievements</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 14 }}>
          {BADGES.map((badge, i) => (
            <motion.div key={badge.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}
              style={{ padding: '18px 14px', borderRadius: 14, textAlign: 'center',
                background: badge.earned ? 'rgba(0,255,136,0.07)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${badge.earned ? 'rgba(0,255,136,0.25)' : 'rgba(255,255,255,0.06)'}`,
                filter: badge.earned ? 'none' : 'grayscale(1)', opacity: badge.earned ? 1 : 0.5 }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{badge.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: badge.earned ? '#f0f4f8' : '#8892a4', marginBottom: 4 }}>{badge.name}</div>
              <div style={{ fontSize: 11, color: '#8892a4', lineHeight: 1.4 }}>{badge.desc}</div>
              {badge.earned && <div style={{ marginTop: 8, fontSize: 11, color: '#00ff88', fontWeight: 700 }}>✓ EARNED</div>}
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
