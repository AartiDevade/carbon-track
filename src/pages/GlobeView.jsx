import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import GlassCard from '../components/ui/GlassCard';

const EarthGlobe = lazy(() => import('../components/three/EarthGlobe'));

export default function GlobeView() {
  const { totalEmissions, categoryBreakdown } = useApp();
  const emissionLevel = Math.min(totalEmissions / 1000, 1);

  const levels = [
    { label: 'Low', range: '< 200 kg', color: '#00ff88', min: 0, max: 0.2 },
    { label: 'Moderate', range: '200–500 kg', color: '#f59e0b', min: 0.2, max: 0.5 },
    { label: 'High', range: '500–800 kg', color: '#f87171', min: 0.5, max: 0.8 },
    { label: 'Critical', range: '> 800 kg', color: '#a855f7', min: 0.8, max: 1 },
  ];
  const currentLevel = levels.find(l => emissionLevel >= l.min && emissionLevel < l.max) || levels[3];

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Space Grotesk', marginBottom: 4 }}>
          3D Carbon <span className="gradient-text">Visualization</span>
        </h1>
        <p style={{ color: '#8892a4', fontSize: 14 }}>Interactive globe showing your carbon impact on Earth</p>
      </div>

      {/* Globe */}
      <GlassCard delay={0} style={{ padding: 0, overflow: 'hidden', marginBottom: 24 }}>
        <div style={{ padding: '20px 24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700 }}>🌍 Earth Carbon Impact</h2>
            <p style={{ fontSize: 13, color: '#8892a4', marginTop: 2 }}>Drag to rotate • Emission heatmap active</p>
          </div>
          <span style={{ padding: '6px 14px', borderRadius: 999, fontWeight: 700, fontSize: 13,
            background: `rgba(${currentLevel.color === '#00ff88' ? '0,255,136' : currentLevel.color === '#f59e0b' ? '245,158,11' : currentLevel.color === '#f87171' ? '248,113,113' : '168,85,247'},0.15)`,
            color: currentLevel.color, border: `1px solid ${currentLevel.color}40` }}>
            {currentLevel.label} Impact
          </span>
        </div>
        <Suspense fallback={<div style={{ height: 480, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8892a4' }}>Loading 3D Globe...</div>}>
          <EarthGlobe emissionLevel={emissionLevel} height={480} />
        </Suspense>
      </GlassCard>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        <div className="glass" style={{ padding: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#f87171', fontFamily: 'Space Grotesk' }}>{totalEmissions.toFixed(0)}</div>
          <div style={{ fontSize: 13, color: '#8892a4', marginTop: 4 }}>kg CO₂ Total</div>
        </div>
        <div className="glass" style={{ padding: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#00ff88', fontFamily: 'Space Grotesk' }}>{Math.round(emissionLevel * 100)}%</div>
          <div style={{ fontSize: 13, color: '#8892a4', marginTop: 4 }}>Impact Level</div>
        </div>
        <div className="glass" style={{ padding: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#00d4ff', fontFamily: 'Space Grotesk' }}>{Math.round(totalEmissions / 365 * 10) / 10}</div>
          <div style={{ fontSize: 13, color: '#8892a4', marginTop: 4 }}>kg/day Average</div>
        </div>
        <div className="glass" style={{ padding: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#a855f7', fontFamily: 'Space Grotesk' }}>{(totalEmissions / 1000).toFixed(2)}</div>
          <div style={{ fontSize: 13, color: '#8892a4', marginTop: 4 }}>tonnes CO₂</div>
        </div>
      </div>

      {/* Impact scale */}
      <GlassCard delay={0.3} style={{ padding: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>📊 Global Emission Scale</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {levels.map((l, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: l.color, flexShrink: 0,
                boxShadow: currentLevel.label === l.label ? `0 0 12px ${l.color}` : 'none' }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: currentLevel.label === l.label ? 700 : 500,
                    color: currentLevel.label === l.label ? l.color : '#f0f4f8' }}>{l.label}</span>
                  <span style={{ fontSize: 12, color: '#8892a4' }}>{l.range}</span>
                </div>
                <div className="progress-bar">
                  <div style={{ height: '100%', borderRadius: 999, background: l.color, width: `${(l.max) * 100}%`, opacity: currentLevel.label === l.label ? 1 : 0.25 }} />
                </div>
              </div>
              {currentLevel.label === l.label && (
                <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6, background: `${l.color}20`, color: l.color, flexShrink: 0 }}>YOU</span>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
