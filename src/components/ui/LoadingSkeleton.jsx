export const SkeletonBox = ({ w = '100%', h = 20, borderRadius = 8 }) => (
  <div className="skeleton" style={{ width: w, height: h, borderRadius }} />
);

export const SkeletonCard = () => (
  <div className="glass" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
    <SkeletonBox w="40%" h={14} />
    <SkeletonBox w="60%" h={32} />
    <SkeletonBox w="30%" h={12} />
  </div>
);

export const SkeletonList = ({ rows = 4 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="glass" style={{ padding: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
        <SkeletonBox w={40} h={40} borderRadius="50%" />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SkeletonBox w="50%" h={12} />
          <SkeletonBox w="30%" h={10} />
        </div>
        <SkeletonBox w={60} h={20} />
      </div>
    ))}
  </div>
);
