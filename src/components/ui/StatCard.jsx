import { motion } from 'framer-motion';
import useAnimatedCounter from '../../hooks/useAnimatedCounter';
import useTilt from '../../hooks/useTilt';

export default function StatCard({ icon, label, value, unit, color = '#00ff88', trend, delay = 0 }) {
  const animated = useAnimatedCounter(value, 1500, 1);
  const { ref, onMouseMove, onMouseLeave } = useTilt(8);

  const colorMap = {
    '#00ff88': { bg: 'rgba(0,255,136,0.1)', border: 'rgba(0,255,136,0.25)' },
    '#00d4ff': { bg: 'rgba(0,212,255,0.1)', border: 'rgba(0,212,255,0.25)' },
    '#a855f7': { bg: 'rgba(168,85,247,0.1)', border: 'rgba(168,85,247,0.25)' },
    '#f59e0b': { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
    '#f87171': { bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.25)' },
  };
  const colors = colorMap[color] || colorMap['#00ff88'];

  return (
    <motion.div
      ref={ref} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className="glass tilt-card"
      style={{ padding: '24px', position: 'relative', overflow: 'hidden',
        border: `1px solid ${colors.border}`, borderRadius: 16,
        transition: 'transform 0.15s ease',
      }}
    >
      {/* Background glow blob */}
      <div style={{
        position: 'absolute', top: -30, right: -30,
        width: 100, height: 100, borderRadius: '50%',
        background: color, opacity: 0.07, filter: 'blur(30px)',
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: colors.bg, border: `1px solid ${colors.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22,
        }}>
          {icon}
        </div>
        {trend !== undefined && (
          <span style={{
            fontSize: 12, fontWeight: 600, padding: '4px 8px', borderRadius: 8,
            background: trend >= 0 ? 'rgba(248,113,113,0.15)' : 'rgba(0,255,136,0.15)',
            color: trend >= 0 ? '#f87171' : '#00ff88',
          }}>
            {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}%
          </span>
        )}
      </div>

      <div style={{ fontSize: 28, fontWeight: 800, color, fontFamily: 'Space Grotesk', lineHeight: 1 }}>
        {animated.toLocaleString()}
        <span style={{ fontSize: 14, fontWeight: 500, color: '#8892a4', marginLeft: 4 }}>{unit}</span>
      </div>
      <div style={{ marginTop: 6, fontSize: 13, color: '#8892a4', fontWeight: 500 }}>{label}</div>
    </motion.div>
  );
}
