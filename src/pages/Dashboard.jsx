import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/ui/StatCard';
import GlassCard from '../components/ui/GlassCard';
import { SkeletonCard } from '../components/ui/LoadingSkeleton';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const EarthGlobe = lazy(() => import('../components/three/EarthGlobe'));

const PIE_COLORS = ['#00ff88','#00d4ff','#a855f7','#f59e0b'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass" style={{ padding: '12px 16px', fontSize: 13 }}>
      <p style={{ fontWeight: 700, marginBottom: 6, color: '#f0f4f8' }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: <strong>{p.value} kg</strong></p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const { user } = useAuth();
  const { totalEmissions, categoryBreakdown, monthlyData, credits, activities } = useApp();
  const todayEmissions = activities
    .filter(a => a.date === new Date().toISOString().split('T')[0])
    .reduce((s, a) => s + a.emission, 0);
  const pieData = Object.entries(categoryBreakdown).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value: parseFloat(value.toFixed(1)),
  }));
  const emissionLevel = Math.min(totalEmissions / 1000, 1);

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Space Grotesk', marginBottom: 4 }}>
          Welcome back, <span className="gradient-text">{user?.displayName?.split(' ')[0] || 'User'}</span> 👋
        </h1>
        <p style={{ color: '#8892a4', fontSize: 14 }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        <StatCard icon="🌍" label="Total CO₂ Emitted" value={totalEmissions} unit="kg" color="#f87171" trend={-8} delay={0} />
        <StatCard icon="📅" label="Today's Emissions" value={todayEmissions} unit="kg" color="#f59e0b" delay={0.1} />
        <StatCard icon="⚡" label="Carbon Credits" value={credits} unit="pts" color="#00ff88" trend={12} delay={0.2} />
        <StatCard icon="🏆" label="Eco Level" value={Math.floor(credits / 100) + 1} unit="LVL" color="#00d4ff" delay={0.3} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20, marginBottom: 24 }}>
        <GlassCard delay={0.2} style={{ padding: 24 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: '#f0f4f8' }}>📈 Monthly Emissions</h2>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="gTravel" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gElec" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="travel" stroke="#00ff88" fill="url(#gTravel)" strokeWidth={2} name="Travel" />
              <Area type="monotone" dataKey="electricity" stroke="#00d4ff" fill="url(#gElec)" strokeWidth={2} name="Electricity" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard delay={0.3} style={{ padding: 24 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: '#f0f4f8' }}>🍩 Category Breakdown</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                dataKey="value" paddingAngle={3} nameKey="name">
                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#0a0f14', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
              <Legend formatter={(v) => <span style={{ color: '#8892a4', fontSize: 12 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20, marginBottom: 24 }}>
        <GlassCard delay={0.4} style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '18px 24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#f0f4f8' }}>🌍 Carbon Globe</h2>
            <span className="badge badge-green">Live</span>
          </div>
          <Suspense fallback={<div style={{ height: 260 }} className="skeleton" />}>
            <EarthGlobe emissionLevel={emissionLevel} height={260} />
          </Suspense>
        </GlassCard>

        <GlassCard delay={0.5} style={{ padding: 24 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, color: '#f0f4f8' }}>📊 Category vs Month</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyData.slice(-6)} barSize={10}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="travel" fill="#00ff88" radius={[4,4,0,0]} name="Travel" />
              <Bar dataKey="electricity" fill="#00d4ff" radius={[4,4,0,0]} name="Electricity" />
              <Bar dataKey="food" fill="#a855f7" radius={[4,4,0,0]} name="Food" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <GlassCard delay={0.6} style={{ padding: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: '#f0f4f8' }}>🕐 Recent Activities</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {activities.slice(0, 5).map(act => (
            <div key={act.id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '12px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: 12,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 22 }}>
                  {{ travel: '🚗', electricity: '⚡', food: '🍽️', shopping: '🛒' }[act.category]}
                </span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#f0f4f8' }}>{act.label}</div>
                  <div style={{ fontSize: 12, color: '#8892a4' }}>{act.date}</div>
                </div>
              </div>
              <span className="badge badge-red">{act.emission} kg CO₂</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
