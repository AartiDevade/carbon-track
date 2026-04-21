import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getAISuggestions } from '../services/aiSuggestions';
import GlassCard from '../components/ui/GlassCard';
import { Sparkles, RefreshCw, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

const IMPACT_COLORS = { high: '#f87171', medium: '#f59e0b', low: '#00d4ff' };
const CAT_ICONS = { travel: '🚗', electricity: '⚡', food: '🍽️', shopping: '🛒' };

export default function AIInsights() {
  const { activities, totalEmissions, categoryBreakdown, earnCredits } = useApp();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(null);

  const refreshSuggestions = () => {
    setLoading(true);
    setTimeout(() => {
      setSuggestions(getAISuggestions(activities, totalEmissions));
      setLoading(false);
    }, 800);
  };

  useEffect(() => { refreshSuggestions(); }, []);

  const handleAccept = (tip) => { earnCredits(10); toast.success('Goal set! +10 credits 🌱'); };

  const topCategory = Object.entries(categoryBreakdown).sort((a, b) => b[1] - a[1])[0];

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Space Grotesk', marginBottom: 4 }}>
            AI <span className="gradient-text">Insights</span>
          </h1>
          <p style={{ color: '#8892a4', fontSize: 14 }}>Personalized tips to shrink your carbon footprint</p>
        </div>
        <button onClick={refreshSuggestions} disabled={loading} className="btn-ghost"
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', fontSize: 13 }}>
          <RefreshCw size={15} style={{ animation: loading ? 'spin-slow 1s linear infinite' : 'none' }} />
          Refresh Tips
        </button>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, rgba(0,255,136,0.1), rgba(0,212,255,0.1))',
        border: '1px solid rgba(0,255,136,0.2)', borderRadius: 16, padding: '24px 28px',
        display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24, flexWrap: 'wrap',
      }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg,#00ff88,#00d4ff)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, flexShrink: 0 }}>🧠</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 4 }}>Your Carbon AI Analysis</div>
          <p style={{ color: '#8892a4', fontSize: 14, maxWidth: 560 }}>
            Based on <strong style={{ color: '#00ff88' }}>{activities.length} activities</strong> and{' '}
            <strong style={{ color: '#f87171' }}>{totalEmissions.toFixed(1)} kg CO₂</strong>.
            {topCategory && <span> Biggest impact: <strong style={{ color: '#f59e0b' }}>{topCategory[0]}</strong>.</span>}
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18, marginBottom: 28 }}>
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <div key={i} className="glass skeleton" style={{ height: 160, borderRadius: 16 }} />)
          : suggestions.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="glass glass-hover" onClick={() => setExpanded(expanded === i ? null : i)}
                style={{ padding: 22, borderRadius: 16, cursor: 'pointer', border: `1px solid ${expanded === i ? 'rgba(0,255,136,0.3)' : 'rgba(255,255,255,0.06)'}` }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 28 }}>{s.icon}</span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#f0f4f8', lineHeight: 1.4 }}>{s.tip}</div>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6, marginTop: 4, display: 'inline-block',
                        background: `rgba(${s.impact === 'high' ? '248,113,113' : s.impact === 'medium' ? '245,158,11' : '0,212,255'},0.15)`,
                        color: IMPACT_COLORS[s.impact] }}>{s.impact.toUpperCase()} IMPACT</span>
                    </div>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#00ff88', flexShrink: 0 }}>-{s.saving}</span>
                </div>
                {expanded === i ? (
                  <div>
                    <p style={{ fontSize: 13, color: '#8892a4', marginBottom: 14, lineHeight: 1.6 }}>{s.detail}</p>
                    <button onClick={(e) => { e.stopPropagation(); handleAccept(s.tip); }} className="btn-primary"
                      style={{ fontSize: 13, padding: '8px 18px', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Sparkles size={14} /> Set as Goal (+10 pts)
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#8892a4', fontSize: 12 }}>
                    <span>Tap to learn more</span><ChevronRight size={13} />
                  </div>
                )}
              </motion.div>
            ))}
      </div>

      <GlassCard delay={0.5} style={{ padding: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18 }}>🎯 Category Goals</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {Object.entries(categoryBreakdown).map(([cat, val]) => {
            const target = { travel: 100, electricity: 60, food: 80, shopping: 40 }[cat] || 80;
            const pct = Math.min(val / target * 100, 100);
            const over = val > target;
            return (
              <div key={cat}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{CAT_ICONS[cat]} {cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                  <span style={{ fontSize: 13, color: over ? '#f87171' : '#00ff88', fontWeight: 600 }}>
                    {val.toFixed(1)} / {target} kg
                  </span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: over ? 'linear-gradient(90deg,#f87171,#f59e0b)' : undefined }} />
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </motion.div>
  );
}
