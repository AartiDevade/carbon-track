import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/ui/GlassCard';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Download, TrendingDown, TrendingUp } from 'lucide-react';
import jsPDF from 'jspdf';
import toast from 'react-hot-toast';

export default function Reports() {
  const { monthlyData, activities, totalEmissions, categoryBreakdown, credits } = useApp();
  const { user } = useAuth();
  const reportRef = useRef();

  const weeklyData = monthlyData.slice(-4).map((m, i) => ({
    week: `Week ${i + 1}`,
    total: m.travel + m.electricity + m.food + m.shopping,
    ...m,
  }));

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.setTextColor(0, 200, 100);
    doc.text('CarbonTrack AI - Emission Report', 20, 25);
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 38);
    doc.text(`User: ${user?.displayName || user?.email || 'N/A'}`, 20, 48);
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('Summary', 20, 65);
    doc.setFontSize(11);
    doc.text(`Total CO2 Emitted: ${totalEmissions.toFixed(2)} kg`, 20, 78);
    doc.text(`Carbon Credits Balance: ${credits} pts`, 20, 90);
    doc.text(`Activities Logged: ${activities.length}`, 20, 102);
    doc.setFontSize(14);
    doc.text('Category Breakdown', 20, 120);
    doc.setFontSize(11);
    let y = 133;
    Object.entries(categoryBreakdown).forEach(([cat, val]) => {
      doc.text(`${cat.charAt(0).toUpperCase() + cat.slice(1)}: ${val.toFixed(2)} kg CO2`, 20, y);
      y += 12;
    });
    doc.setFontSize(14);
    doc.text('Recent Activities (Last 5)', 20, y + 10);
    doc.setFontSize(10);
    y += 23;
    activities.slice(0, 5).forEach(act => {
      doc.text(`• ${act.label} — ${act.emission} kg CO2 (${act.date})`, 20, y);
      y += 11;
    });
    doc.save('CarbonTrack_Report.pdf');
    toast.success('📄 PDF Report downloaded!');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Space Grotesk', marginBottom: 4 }}>
            Emission <span className="gradient-text">Reports</span>
          </h1>
          <p style={{ color: '#8892a4', fontSize: 14 }}>Weekly & monthly insights on your carbon footprint</p>
        </div>
        <button onClick={downloadPDF} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Download size={16} /> Download PDF
        </button>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'This Month', value: monthlyData[new Date().getMonth()], color: '#f87171', icon: '📅' },
          { label: 'Last Month', value: monthlyData[new Date().getMonth() - 1] || monthlyData[11], color: '#f59e0b', icon: '📆' },
          { label: 'Best Month', value: monthlyData.reduce((b, m) => (m.travel + m.electricity + m.food) < (b.travel + b.electricity + b.food) ? m : b, monthlyData[0]), color: '#00ff88', icon: '🏆' },
        ].map((item, i) => {
          const total = item.value ? (item.value.travel + item.value.electricity + item.value.food + item.value.shopping) : 0;
          return (
            <div key={i} className="glass" style={{ padding: 20 }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: item.color, fontFamily: 'Space Grotesk' }}>{total.toFixed(0)}</div>
              <div style={{ fontSize: 11, color: '#8892a4' }}>kg CO₂</div>
              <div style={{ fontSize: 13, color: '#f0f4f8', marginTop: 4 }}>{item.label}</div>
            </div>
          );
        })}
        <div className="glass" style={{ padding: 20 }}>
          <div style={{ fontSize: 24, marginBottom: 8 }}>⚡</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#00ff88', fontFamily: 'Space Grotesk' }}>{credits}</div>
          <div style={{ fontSize: 11, color: '#8892a4' }}>pts</div>
          <div style={{ fontSize: 13, color: '#f0f4f8', marginTop: 4 }}>Credits Earned</div>
        </div>
      </div>

      {/* Weekly Chart */}
      <GlassCard delay={0.2} style={{ padding: 24, marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>📊 Weekly Breakdown</h2>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={weeklyData} barSize={14}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="week" tick={{ fill: '#8892a4', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#8892a4', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#0a0f14', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
            <Legend formatter={v => <span style={{ color: '#8892a4', fontSize: 12 }}>{v}</span>} />
            <Bar dataKey="travel" fill="#00ff88" radius={[4,4,0,0]} name="Travel" />
            <Bar dataKey="electricity" fill="#00d4ff" radius={[4,4,0,0]} name="Electricity" />
            <Bar dataKey="food" fill="#a855f7" radius={[4,4,0,0]} name="Food" />
            <Bar dataKey="shopping" fill="#f59e0b" radius={[4,4,0,0]} name="Shopping" />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Monthly Trend */}
      <GlassCard delay={0.3} style={{ padding: 24, marginBottom: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>📈 Monthly Trend</h2>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={monthlyData.map(m => ({ ...m, total: m.travel + m.electricity + m.food + m.shopping }))}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fill: '#8892a4', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#8892a4', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#0a0f14', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
            <Line type="monotone" dataKey="total" stroke="#00ff88" strokeWidth={2.5} dot={{ fill: '#00ff88', r: 3 }} name="Total kg CO₂" />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Activity table */}
      <GlassCard delay={0.4} style={{ padding: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>📋 All Activities</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                {['Date','Activity','Category','Amount','CO₂ (kg)'].map(h => (
                  <th key={h} style={{ padding: '10px 12px', textAlign: 'left', color: '#8892a4', fontWeight: 600, fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {activities.map((act, i) => (
                <tr key={act.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent' }}>
                  <td style={{ padding: '10px 12px', color: '#8892a4' }}>{act.date}</td>
                  <td style={{ padding: '10px 12px', color: '#f0f4f8', fontWeight: 500 }}>{act.label}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <span className={`badge ${{ travel:'badge-green',electricity:'badge-blue',food:'badge-purple',shopping:'' }[act.category]}`}>{act.category}</span>
                  </td>
                  <td style={{ padding: '10px 12px', color: '#8892a4' }}>{act.amount} {act.unit}</td>
                  <td style={{ padding: '10px 12px', color: '#f87171', fontWeight: 700 }}>{act.emission}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </motion.div>
  );
}
