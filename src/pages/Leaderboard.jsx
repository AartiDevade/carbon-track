import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { Trophy, Medal, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

// Mock leaderboard data
const LEADERBOARD = [
  { rank: 1, name: 'Priya Sharma', credits: 1240, reduction: 42, avatar: '👩', badge: '🥇' },
  { rank: 2, name: 'Rohan Mehta', credits: 1105, reduction: 38, avatar: '👨', badge: '🥈' },
  { rank: 3, name: 'Aisha Khan', credits: 980, reduction: 35, avatar: '👩‍💼', badge: '🥉' },
  { rank: 4, name: 'Vikram Singh', credits: 870, reduction: 31, avatar: '🧑', badge: '⭐' },
  { rank: 5, name: 'Neha Gupta', credits: 820, reduction: 29, avatar: '👩‍🔬', badge: '⭐' },
  { rank: 6, name: 'Arjun Das', credits: 760, reduction: 26, avatar: '🧑‍💻', badge: '⭐' },
  { rank: 7, name: 'Shreya Patel', credits: 710, reduction: 24, avatar: '👩‍🎓', badge: '⭐' },
  { rank: 8, name: 'Karan Joshi', credits: 640, reduction: 21, avatar: '🧑‍🏫', badge: '⭐' },
  { rank: 9, name: 'Divya Nair', credits: 590, reduction: 19, avatar: '👩‍🎨', badge: '⭐' },
  { rank: 10, name: 'Amit Kumar', credits: 530, reduction: 17, avatar: '🧑‍🌾', badge: '⭐' },
];

export default function Leaderboard() {
  const { credits } = useApp();
  // Find user's position
  const userRank = LEADERBOARD.findIndex(u => credits > u.credits) + 1 || LEADERBOARD.length + 1;

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Space Grotesk', marginBottom: 4 }}>
          🏆 <span className="gradient-text">Leaderboard</span>
        </h1>
        <p style={{ color: '#8892a4', fontSize: 14 }}>Top eco-warriors reducing their carbon footprint</p>
      </div>

      {/* Top 3 Podium */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr', gap: 16, marginBottom: 28, alignItems: 'flex-end' }}>
        {[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((user, i) => {
          const heights = ['160px', '200px', '140px'];
          const colors = ['#8892a4', '#00ff88', '#f59e0b'];
          const labels = ['2nd', '1st', '3rd'];
          return (
            <motion.div key={user.rank} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass" style={{ padding: '20px 16px', textAlign: 'center', height: heights[i],
                border: `1px solid ${colors[i]}30`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{user.avatar}</div>
              <div style={{ fontSize: 22 }}>{user.badge}</div>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#f0f4f8', marginTop: 6 }}>{user.name.split(' ')[0]}</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: colors[i], fontFamily: 'Space Grotesk', marginTop: 4 }}>{user.credits}</div>
              <div style={{ fontSize: 11, color: '#8892a4' }}>credits • {labels[i]}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Your rank */}
      <div style={{ background: 'linear-gradient(135deg, rgba(0,255,136,0.1), rgba(0,212,255,0.07))',
        border: '1px solid rgba(0,255,136,0.25)', borderRadius: 14, padding: '16px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg,#00ff88,#00d4ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#000', fontSize: 18 }}>YOU</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Your Position</div>
            <div style={{ fontSize: 13, color: '#8892a4' }}>{credits} credits earned</div>
          </div>
        </div>
        <div style={{ fontSize: 28, fontWeight: 900, color: '#00ff88', fontFamily: 'Space Grotesk' }}>#{userRank}</div>
      </div>

      {/* Full list */}
      <GlassCard delay={0.3} style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <h2 style={{ fontSize: 16, fontWeight: 700 }}>🌍 Global Rankings</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {LEADERBOARD.map((user, i) => (
            <motion.div key={user.rank} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
              style={{ display: 'flex', alignItems: 'center', padding: '14px 24px', gap: 16,
                borderBottom: i < LEADERBOARD.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                background: user.rank <= 3 ? 'rgba(0,255,136,0.025)' : 'transparent' }}>
              <div style={{ width: 32, textAlign: 'center', fontWeight: 800, fontSize: 15,
                color: user.rank === 1 ? '#00ff88' : user.rank === 2 ? '#8892a4' : user.rank === 3 ? '#f59e0b' : '#4a5568' }}>
                {user.rank <= 3 ? user.badge : `#${user.rank}`}
              </div>
              <div style={{ fontSize: 24 }}>{user.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: '#f0f4f8' }}>{user.name}</div>
                <div style={{ fontSize: 12, color: '#8892a4' }}>Reduced {user.reduction}% this month</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: '#00ff88', fontFamily: 'Space Grotesk' }}>{user.credits}</div>
                <div style={{ fontSize: 11, color: '#8892a4' }}>credits</div>
              </div>
              <div style={{ width: 80 }}>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(user.credits / LEADERBOARD[0].credits) * 100}%` }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
