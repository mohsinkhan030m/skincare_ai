import { useSkin } from '../context/SkinContext';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Products() {
  const { recommendedProducts, simulatedCondition } = useSkin();

  if (!recommendedProducts || recommendedProducts.length === 0) {
    return (
      <div className="container text-center flex flex-col items-center justify-center" style={{ minHeight: '60vh' }}>
        <h1 style={{ marginBottom: '1rem' }}>No Products Recommended Yet</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', maxWidth: '400px' }}>
          Please complete your skin analysis first so we can curate a specific list of products tailored to your skin.
        </p>
        <Link to="/" className="btn btn-primary">
          Start Analysis
          <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '3rem 0', backgroundColor: 'var(--color-background)', minHeight: '100vh' }}>
      <div className="container">
        <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <div style={styles.badge}>
            <Sparkles size={16} />
            Tailored for {simulatedCondition === 'Acne' ? 'Acne-Prone' : simulatedCondition} Skin
          </div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Your Curated Collection</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
            These products have been specifically selected by our AI based on your latest analysis.
          </p>
        </header>

        <div className="grid gap-6" style={styles.grid}>
          {recommendedProducts.map((product, idx) => (
            <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${idx * 50}ms` }}>
              <ProductCard 
                {...product} 
                tag={idx === 0 ? "Top Match" : "Recommended"}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .grid-cols-4 { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .grid-cols-4 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'var(--accent-bg)',
    color: 'var(--color-primary)',
    padding: '0.5rem 1rem',
    borderRadius: 'var(--radius-full)',
    fontWeight: '600',
    fontSize: '0.9rem',
    marginBottom: '1rem',
    border: '1px solid var(--accent-border)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
  }
};
