import { TrendingUp, Camera, Calendar } from 'lucide-react';

export default function Profile() {
  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Your Skin Journey</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
          Track your progress and monitor improvements over time.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-8" style={styles.grid}>
        
        {/* Progress Graph/Stats Card */}
        <div className="card flex flex-col justify-between animate-slide-up">
          <div>
            <div style={styles.cardHeader}>
              <h2 style={{ fontSize: '1.25rem' }}>Skin Clear Rate</h2>
              <TrendingUp color="var(--color-success)" />
            </div>
            
            <div style={styles.statsRow}>
              <div style={styles.stat}>
                <span style={styles.statValue}>+45%</span>
                <span style={styles.statLabel}>Improvement</span>
              </div>
              <div style={styles.stat}>
                <span style={styles.statValue}>Week 4</span>
                <span style={styles.statLabel}>Current Phase</span>
              </div>
            </div>

            {/* Dummy Bar Chart */}
            <div style={styles.chartContainer}>
              {[20, 35, 50, 75].map((height, i) => (
                <div key={i} style={styles.chartColumn}>
                  <div style={{ ...styles.chartBar, height: `${height}%` }} />
                  <span style={styles.chartLabel}>W{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
          
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '1rem' }}>
            Consistent use of Salicylic Acid has significantly reduced active breakouts.
          </p>
        </div>

        {/* Before / After Card */}
        <div className="card animate-slide-up delay-100">
          <div style={styles.cardHeader}>
            <h2 style={{ fontSize: '1.25rem' }}>Before & After</h2>
            <Camera color="var(--color-primary)" />
          </div>

          <div style={styles.beforeAfterGrid}>
            <div style={styles.imageBox}>
              <div style={styles.imagePlaceholder}>Day 1</div>
              <span style={styles.dateLabel}>Oct 12, 2023</span>
            </div>
            <div style={styles.imageBox}>
              <div style={{...styles.imagePlaceholder, backgroundColor: 'var(--color-primary)', color: 'white'}}>Day 28</div>
              <span style={styles.dateLabel}>Nov 9, 2023</span>
            </div>
          </div>
          
          <button className="btn btn-outline" style={{ width: '100%', marginTop: '1.5rem' }}>
            <Calendar size={18} />
            Add New Log
          </button>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  statsRow: {
    display: 'flex',
    gap: '2rem',
    marginBottom: '2rem',
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--color-primary)',
  },
  statLabel: {
    fontSize: '0.9rem',
    color: 'var(--color-text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  chartContainer: {
    height: '150px',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingTop: '1rem',
    borderBottom: '1px solid var(--color-border)',
  },
  chartColumn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
    width: '40px',
    height: '100%',
    justifyContent: 'flex-end',
  },
  chartBar: {
    width: '100%',
    backgroundColor: 'var(--color-primary)',
    borderRadius: '4px 4px 0 0',
    transition: 'height 1s ease-out',
  },
  chartLabel: {
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
  },
  beforeAfterGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  imageBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: '1',
    backgroundColor: 'var(--color-border)',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    color: 'var(--color-text-muted)',
    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)',
  },
  dateLabel: {
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
    textAlign: 'center',
  }
};
