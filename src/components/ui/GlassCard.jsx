import { motion } from 'framer-motion';
import useTilt from '../../hooks/useTilt';

/**
 * GlassCard - Reusable glassmorphism card
 * Props: tilt, glow, className, style, children, onClick, delay
 */
export default function GlassCard({ children, tilt = false, glow = false, className = '', style = {}, onClick, delay = 0 }) {
  const tiltProps = useTilt(10);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      ref={tilt ? tiltProps.ref : undefined}
      onMouseMove={tilt ? tiltProps.onMouseMove : undefined}
      onMouseLeave={tilt ? tiltProps.onMouseLeave : undefined}
      onClick={onClick}
      className={`glass glass-hover tilt-card ${glow ? 'animate-pulse-glow' : ''} ${className}`}
      style={{
        padding: '24px',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.15s ease, box-shadow 0.3s',
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}
