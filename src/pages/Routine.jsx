import { useSkin } from '../context/SkinContext';
import { Sun, Moon, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Routine() {
  const { recommendedRoutine } = useSkin();

  if (!recommendedRoutine) {
    return (
      <div className="container text-center flex flex-col items-center justify-center" style={{ minHeight: '60vh' }}>
        <h1 style={{ marginBottom: '1rem' }}>No Routine Saved</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', maxWidth: '400px' }}>
          Please complete your skin analysis first so we can automatically generate your personalized skincare routine.
        </p>
        <Link to="/" className="btn btn-primary">
          Start Analysis
          <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '3rem 0', backgroundColor: 'var(--color-background)' }}>
      <div className="container">
        <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Your Daily Routine</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
            Follow these steps consistently for optimal results.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-8" style={styles.grid}>
          {/* Morning Routine */}
          <div className="card animate-slide-up">
            <div style={styles.cardHeader}>
              <Sun size={28} color="#FBBF24" />
              <h2>Morning Routine</h2>
            </div>
            
            <div style={styles.timeline}>
              {recommendedRoutine.morning.map((product, index) => (
                <div key={`m-${index}`} style={styles.timelineItem}>
                  <div style={styles.stepCircle}>{index + 1}</div>
                  <img src={product.image || "/product_dummy.png"} alt={product.name} style={styles.image} />
                  <div style={styles.itemContent}>
                    <span style={styles.itemType}>{product.type}</span>
                    <h4 style={styles.itemName}>{product.name}</h4>
                    <p style={styles.itemBrand}>{product.brand}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Night Routine */}
          <div className="card animate-slide-up delay-100">
            <div style={styles.cardHeader}>
              <Moon size={28} color="#60A5FA" />
              <h2>Night Routine</h2>
            </div>

            <div style={styles.timeline}>
              {recommendedRoutine.night.map((product, index) => (
                <div key={`n-${index}`} style={styles.timelineItem}>
                  <div style={{...styles.stepCircle, backgroundColor: '#EFF6FF', color: '#3B82F6'}}>{index + 1}</div>
                  <img src={product.image || "/product_dummy.png"} alt={product.name} style={styles.image} />
                  <div style={styles.itemContent}>
                    <span style={styles.itemType}>{product.type}</span>
                    <h4 style={styles.itemName}>{product.name}</h4>
                    <p style={styles.itemBrand}>{product.brand}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .grid-cols-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  grid: {
    gridTemplateColumns: '1fr 1fr',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '2rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid var(--color-border)',
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  timelineItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    transition: 'transform var(--transition-fast)',
  },
  stepCircle: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent-bg)',
    color: 'var(--color-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    flexShrink: 0,
  },
  image: {
    width: '60px',
    height: '60px',
    objectFit: 'contain',
    mixBlendMode: 'multiply',
    backgroundColor: 'var(--color-background)',
    borderRadius: '8px',
    padding: '0.25rem',
  },
  itemContent: {
    display: 'flex',
    flexDirection: 'column',
  },
  itemType: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--color-primary)',
    fontWeight: '600',
  },
  itemName: {
    fontSize: '1rem',
    fontWeight: '600',
    margin: '0.25rem 0',
  },
  itemBrand: {
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
  }
};
