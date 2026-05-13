import { X, Check } from 'lucide-react';

export default function CompareModal({ product1, product2, onClose }) {
  if (!product1 || !product2) return null;

  return (
    <div style={styles.overlay}>
      <div className="card animate-slide-up" style={styles.modal}>
        <div style={styles.header}>
          <h2>Compare Products</h2>
          <button onClick={onClose} style={styles.closeBtn}>
            <X size={24} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4" style={styles.compareGrid}>
          
          {/* Product 1 Column */}
          <div style={styles.column}>
            <img src="/product_dummy.png" alt={product1.name} style={styles.image} />
            <span style={styles.brand}>{product1.brand}</span>
            <h3 style={styles.name}>{product1.name}</h3>
            <p style={styles.price}>Rs. {product1.price.toLocaleString()}</p>
            
            <div style={styles.specs}>
              <div style={styles.specRow}>
                <Check size={16} color="var(--color-success)" />
                <span>Good for Acne</span>
              </div>
              <div style={styles.specRow}>
                <Check size={16} color="var(--color-success)" />
                <span>Oil-Free</span>
              </div>
            </div>
          </div>

          {/* Product 2 Column */}
          <div style={{ ...styles.column, borderLeft: '1px solid var(--color-border)', paddingLeft: '1rem' }}>
            <img src="/product_dummy.png" alt={product2.name} style={styles.image} />
            <span style={styles.brand}>{product2.brand}</span>
            <h3 style={styles.name}>{product2.name}</h3>
            <p style={styles.price}>Rs. {product2.price.toLocaleString()}</p>
            
            <div style={styles.specs}>
              <div style={styles.specRow}>
                <Check size={16} color="var(--color-success)" />
                <span>Brightening</span>
              </div>
              <div style={styles.specRow}>
                <X size={16} color="var(--color-warning)" />
                <span>Contains Oil</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    padding: '1rem',
    backdropFilter: 'blur(4px)',
  },
  modal: {
    width: '100%',
    maxWidth: '800px',
    backgroundColor: 'var(--color-surface)',
    maxHeight: '90vh',
    overflowY: 'auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    borderBottom: '1px solid var(--color-border)',
    paddingBottom: '1rem',
  },
  closeBtn: {
    color: 'var(--color-text-muted)',
    padding: '0.5rem',
  },
  compareGrid: {
    marginTop: '1rem',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  image: {
    width: '120px',
    height: '120px',
    objectFit: 'contain',
    marginBottom: '1rem',
    mixBlendMode: 'multiply',
  },
  brand: {
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
    textTransform: 'uppercase',
  },
  name: {
    fontSize: '1.1rem',
    fontWeight: '600',
    margin: '0.5rem 0',
  },
  price: {
    color: 'var(--color-primary)',
    fontWeight: '700',
    fontSize: '1.2rem',
    marginBottom: '1.5rem',
  },
  specs: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    alignItems: 'flex-start',
    backgroundColor: 'var(--color-background)',
    padding: '1rem',
    borderRadius: 'var(--radius-md)',
  },
  specRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.9rem',
  }
};
