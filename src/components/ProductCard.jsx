import { ShoppingCart, Beaker } from 'lucide-react';

export default function ProductCard({ image, name, price, tag, brand, ingredients, onCompare }) {
  return (
    <div className="card flex flex-col" style={styles.card}>
      <div style={styles.imageWrapper}>
        <img src={image || "/product_dummy.png"} alt={name} style={styles.image} />
        {tag && <span style={styles.tag}>{tag}</span>}
      </div>
      
      <div style={styles.content}>
        <span style={styles.brand}>{brand}</span>
        <h3 style={styles.name}>{name}</h3>
        <p style={styles.price}>Rs. {price.toLocaleString()}</p>

        {ingredients && ingredients.length > 0 && (
          <div style={styles.ingredients}>
            <Beaker size={14} color="var(--color-text-muted)" />
            <span>{ingredients.join(', ')}</span>
          </div>
        )}
        
        <div style={styles.actions}>
          <button className="btn btn-primary" style={styles.buyBtn}>
            <ShoppingCart size={16} />
            Buy Now
          </button>
          {onCompare && (
            <button className="btn btn-outline" style={styles.compareBtn} onClick={onCompare}>
              Compare
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: '0',
    overflow: 'hidden',
    height: '100%',
  },
  imageWrapper: {
    position: 'relative',
    height: '200px',
    backgroundColor: '#f8f8f8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
  },
  image: {
    maxHeight: '100%',
    maxWidth: '100%',
    objectFit: 'contain',
    mixBlendMode: 'multiply',
  },
  tag: {
    position: 'absolute',
    top: '1rem',
    left: '1rem',
    backgroundColor: 'var(--color-primary)',
    color: 'white',
    padding: '0.25rem 0.75rem',
    borderRadius: 'var(--radius-full)',
    fontSize: '0.75rem',
    fontWeight: '600',
    boxShadow: 'var(--shadow-sm)',
  },
  content: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  brand: {
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '0.25rem',
  },
  name: {
    fontSize: '1.1rem',
    marginBottom: '0.5rem',
    fontWeight: '600',
  },
  price: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--color-primary)',
    marginBottom: '1rem',
  },
  ingredients: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.5rem',
    fontSize: '0.8rem',
    color: 'var(--color-text-muted)',
    marginBottom: '1.5rem',
    backgroundColor: 'var(--color-background)',
    padding: '0.5rem',
    borderRadius: 'var(--radius-md)',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: 'auto',
  },
  buyBtn: {
    flex: 1,
    padding: '0.5rem',
    fontSize: '0.9rem',
  },
  compareBtn: {
    padding: '0.5rem 1rem',
    fontSize: '0.9rem',
  }
};
