import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateEmission, EMISSION_FACTORS } from '../services/carbonCalculator';
import toast from 'react-hot-toast';
import GlassCard from '../components/ui/GlassCard';

const CATEGORIES = {
  travel:      { label: 'Travel',      icon: '🚗', unit: 'km',    types: ['car','bus','train','flight','motorcycle','bicycle','walking'] },
  electricity: { label: 'Electricity', icon: '⚡', unit: 'kWh',   types: ['kwh'] },
  food:        { label: 'Food',        icon: '🍽️', unit: 'kg',    types: ['beef','pork','chicken','fish','eggs','dairy','vegetables','grains','vegan'] },
  shopping:    { label: 'Shopping',    icon: '🛒', unit: 'items',  types: ['clothes','electronics','furniture','general'] },
};

const BADGE_COLORS = { travel: 'badge-green', electricity: 'badge-blue', food: 'badge-purple', shopping: '' };

export default function ActivityTracker() {
  const { activities, addActivity, deleteActivity } = useApp();
  const [form, setForm] = useState({ label: '', category: 'travel', type: 'car', amount: '' });
  const [listening, setListening] = useState(false);
  const [filter, setFilter] = useState('all');
  const [preview, setPreview] = useState(null);

  const catConfig = CATEGORIES[form.category];

  // Update emission preview on form change
  const handleForm = (field, val) => {
    const next = { ...form, [field]: val };
    if (field === 'category') next.type = Object.keys(EMISSION_FACTORS[val] || {})[0] || '';
    setForm(next);
    if (next.amount && next.category && next.type) {
      setPreview(calculateEmission(next.category, next.type, parseFloat(next.amount)));
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.amount || parseFloat(form.amount) <= 0) { toast.error('Enter a valid amount'); return; }
    const emission = calculateEmission(form.category, form.type, parseFloat(form.amount));
    addActivity({
      label: form.label || `${catConfig.label} – ${form.type}`,
      category: form.category, type: form.type,
      amount: parseFloat(form.amount), unit: catConfig.unit, emission,
    });
    toast.success(`+5 credits earned! 🌿 Logged ${emission} kg CO₂`);
    setForm({ label: '', category: 'travel', type: 'car', amount: '' });
    setPreview(null);
  };

  // Voice input via Web Speech API
  const toggleVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      toast.error('Voice input not supported in this browser');
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = 'en-US';
    rec.onstart = () => setListening(true);
    rec.onend   = () => setListening(false);
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript.toLowerCase();
      toast.success(`Heard: "${text}"`);
      // Parse simple commands: "drove 30 km" / "ate beef 0.5 kg"
      const kmMatch = text.match(/(\d+\.?\d*)\s*km/);
      if (kmMatch) handleForm('amount', kmMatch[1]);
    };
    rec.start();
  };

  const filtered = filter === 'all' ? activities : activities.filter(a => a.category === filter);

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Space Grotesk', marginBottom: 4 }}>
          Activity <span className="gradient-text">Tracker</span>
        </h1>
        <p style={{ color: '#8892a4', fontSize: 14 }}>Log your daily activities to calculate carbon footprint</p>
      </div>

      {/* Add Activity Form */}
      <GlassCard delay={0} style={{ marginBottom: 24, padding: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700 }}>➕ Log New Activity</h2>
          <button onClick={toggleVoice}
            style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: listening ? 'rgba(239,68,68,0.2)' : 'rgba(0,255,136,0.1)',
              color: listening ? '#f87171' : '#00ff88', fontWeight: 600, fontSize: 13,
            }}>
            {listening ? <MicOff size={16} /> : <Mic size={16} />}
            {listening ? 'Listening...' : 'Voice Input'}
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 16 }}>
            {/* Category */}
            <div>
              <label style={{ fontSize: 12, color: '#8892a4', fontWeight: 600, display: 'block', marginBottom: 6 }}>CATEGORY</label>
              <select className="input-field" value={form.category} onChange={e => handleForm('category', e.target.value)}>
                {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v.icon} {v.label}</option>)}
              </select>
            </div>
            {/* Type */}
            <div>
              <label style={{ fontSize: 12, color: '#8892a4', fontWeight: 600, display: 'block', marginBottom: 6 }}>TYPE</label>
              <select className="input-field" value={form.type} onChange={e => handleForm('type', e.target.value)}>
                {catConfig.types.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>
            {/* Amount */}
            <div>
              <label style={{ fontSize: 12, color: '#8892a4', fontWeight: 600, display: 'block', marginBottom: 6 }}>AMOUNT ({catConfig.unit})</label>
              <input className="input-field" type="number" min="0" step="0.1" placeholder="e.g. 25"
                value={form.amount} onChange={e => handleForm('amount', e.target.value)} />
            </div>
            {/* Label */}
            <div>
              <label style={{ fontSize: 12, color: '#8892a4', fontWeight: 600, display: 'block', marginBottom: 6 }}>LABEL (optional)</label>
              <input className="input-field" type="text" placeholder="e.g. Morning commute"
                value={form.label} onChange={e => handleForm('label', e.target.value)} />
            </div>
          </div>

          {/* Live preview */}
          {preview !== null && (
            <div style={{
              padding: '12px 16px', borderRadius: 10, marginBottom: 14,
              background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.2)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ fontSize: 20 }}>🌱</span>
              <div>
                <div style={{ fontSize: 13, color: '#8892a4' }}>Estimated emission</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#00ff88', fontFamily: 'Space Grotesk' }}>
                  {preview} <span style={{ fontSize: 14 }}>kg CO₂</span>
                </div>
              </div>
            </div>
          )}

          <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Plus size={18} /> Add Activity (+5 credits)
          </button>
        </form>
      </GlassCard>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {['all', ...Object.keys(CATEGORIES)].map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}
            style={{
              padding: '6px 14px', borderRadius: 10, border: '1px solid',
              cursor: 'pointer', fontSize: 13, fontWeight: 600,
              borderColor: filter === cat ? '#00ff88' : 'rgba(255,255,255,0.1)',
              background: filter === cat ? 'rgba(0,255,136,0.1)' : 'transparent',
              color: filter === cat ? '#00ff88' : '#8892a4',
            }}>
            {cat === 'all' ? 'All' : CATEGORIES[cat]?.icon + ' ' + CATEGORIES[cat]?.label}
          </button>
        ))}
      </div>

      {/* Activity list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <AnimatePresence>
          {filtered.length === 0 && (
            <GlassCard style={{ textAlign: 'center', padding: 40 }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🌿</div>
              <p style={{ color: '#8892a4' }}>No activities logged yet. Start tracking!</p>
            </GlassCard>
          )}
          {filtered.map((act, i) => (
            <motion.div key={act.id}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
              transition={{ delay: i * 0.04 }}
              className="glass"
              style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, background: 'rgba(0,255,136,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0
                }}>
                  {{ travel: '🚗', electricity: '⚡', food: '🍽️', shopping: '🛒' }[act.category]}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#f0f4f8', marginBottom: 2 }}>{act.label}</div>
                  <div style={{ fontSize: 12, color: '#8892a4' }}>
                    {act.amount} {act.unit} • {act.type} • {act.date}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="badge badge-red">{act.emission} kg CO₂</span>
                <button onClick={() => { deleteActivity(act.id); toast.success('Activity removed'); }}
                  style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: 6, cursor: 'pointer', color: '#f87171' }}>
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
