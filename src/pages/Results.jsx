import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import CompareModal from '../components/CompareModal';
import { Sun, Moon, Info, Settings2, CheckCircle2 } from 'lucide-react';
import { useSkin } from '../context/SkinContext';
import { Link } from 'react-router-dom';

export default function Results() {
  const { analysisResult, recommendedRoutine, recommendedProducts } = useSkin();
  const [budget, setBudget] = useState('all');
  const [compareList, setCompareList] = useState([]);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (analysisResult) {
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [analysisResult]);

  if (!analysisResult) {
    return (
      <div className="container text-center" style={{ padding: '5rem 0' }}>
        <h2>No Analysis Found</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>Please complete the skin analysis to view your results.</p>
        <Link to="/" className="btn btn-primary">Go to Home</Link>
      </div>
    );
  }

  const filteredProducts = budget === 'all' 
    ? recommendedProducts 
    : budget === 'under2000' 
      ? recommendedProducts.filter(p => p.price <= 2000)
      : budget === '2000-4000'
        ? recommendedProducts.filter(p => p.price > 2000 && p.price <= 4000)
        : recommendedProducts.filter(p => p.price > 4000);

  const handleCompare = (product) => {
    if (compareList.length === 0) {
      setCompareList([product]);
    } else if (compareList.length === 1 && compareList[0].id !== product.id) {
      setCompareList([...compareList, product]);
    }
  };

  const closeCompare = () => setCompareList([]);

  return (
    <div style={{ padding: '3rem 0', backgroundColor: 'var(--color-background)', position: 'relative' }}>
      
      {/* Success Toast */}
      <div style={{...styles.toast, transform: showToast ? 'translateY(0)' : 'translateY(-150%)', opacity: showToast ? 1 : 0}}>
        <CheckCircle2 color="white" size={20} />
        Your personalized routine and products have been saved!
      </div>

      <div className="container">
        <header style={styles.header}>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Your Skin Analysis</h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
              Based on your photo, here is your personalized dermatology report.
            </p>
          </div>
        </header>

        <div className="grid gap-8" style={styles.mainGrid}>
          
          {/* Left Column: AI Detection & Explanation */}
          <div className="flex flex-col gap-8">
            <section className="card animate-slide-up delay-100">
              <h2 style={styles.sectionTitle}>🧠 Detected Condition</h2>
              
              <div style={styles.progressRow}>
                <div className="flex justify-between" style={{ marginBottom: '0.5rem' }}>
                  <span style={styles.metricLabel}>Oil Level</span>
                  <span style={styles.metricValue}>{analysisResult.oilLevel}%</span>
                </div>
                <div style={styles.progressBarBg}>
                  <div style={{...styles.progressBarFill, width: `${analysisResult.oilLevel}%`, backgroundColor: analysisResult.oilLevel > 60 ? 'var(--color-warning)' : 'var(--color-success)'}} />
                </div>
              </div>

              <div style={styles.progressRow}>
                <div className="flex justify-between" style={{ marginBottom: '0.5rem' }}>
                  <span style={styles.metricLabel}>Acne / Breakouts</span>
                  <span style={styles.metricValue}>{analysisResult.acneLevel}%</span>
                </div>
                <div style={styles.progressBarBg}>
                  <div style={{...styles.progressBarFill, width: `${analysisResult.acneLevel}%`, backgroundColor: analysisResult.acneLevel > 40 ? 'var(--color-secondary)' : 'var(--color-success)'}} />
                </div>
              </div>

              <div style={styles.progressRow}>
                <div className="flex justify-between" style={{ marginBottom: '0.5rem' }}>
                  <span style={styles.metricLabel}>Dryness</span>
                  <span style={styles.metricValue}>{analysisResult.drynessLevel}%</span>
                </div>
                <div style={styles.progressBarBg}>
                  <div style={{...styles.progressBarFill, width: `${analysisResult.drynessLevel}%`, backgroundColor: analysisResult.drynessLevel > 60 ? 'var(--color-warning)' : 'var(--color-success)'}} />
                </div>
              </div>

              <div style={styles.explanationBox}>
                <Info size={24} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-main)' }}>
                  <strong>AI Insights:</strong> {analysisResult.explanation}
                </p>
              </div>
            </section>

            <section className="card animate-slide-up delay-200">
              <h2 style={styles.sectionTitle}>🧴 Recommended Routine</h2>
              
              <div style={styles.routineBlock}>
                <div style={styles.routineHeader}>
                  <Sun size={20} color="#FBBF24" />
                  <h3 style={{ fontSize: '1.1rem' }}>Morning Routine</h3>
                </div>
                <ul style={styles.routineList}>
                  {recommendedRoutine.morning.map((prod, i) => (
                    <li key={i}>{i + 1}. {prod.name}</li>
                  ))}
                </ul>
              </div>

              <div style={{ ...styles.routineBlock, marginTop: '1.5rem' }}>
                <div style={styles.routineHeader}>
                  <Moon size={20} color="#60A5FA" />
                  <h3 style={{ fontSize: '1.1rem' }}>Night Routine</h3>
                </div>
                <ul style={styles.routineList}>
                  {recommendedRoutine.night.map((prod, i) => (
                    <li key={i}>{i + 1}. {prod.name}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Right Column: Products & Filter */}
          <div className="flex flex-col gap-6 animate-slide-up delay-300">
            <div className="flex items-center justify-between">
              <h2 style={{ ...styles.sectionTitle, margin: 0 }}>🛍️ Product Matches</h2>
              
              <div style={styles.filterWrapper}>
                <Settings2 size={18} color="var(--color-text-muted)" />
                <select 
                  style={styles.select}
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  <option value="all">All Budgets</option>
                  <option value="under2000">Under 2,000 PKR</option>
                  <option value="2000-4000">2,000 - 4,000 PKR</option>
                  <option value="premium">Premium (4,000+ PKR)</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="card text-center" style={{ padding: '3rem' }}>
                <p style={{ color: 'var(--color-text-muted)' }}>No products found in this price range.</p>
              </div>
            ) : (
              <div>
                {compareList.length === 1 && (
                  <div style={{ padding: '1rem', backgroundColor: 'var(--accent-bg)', color: 'var(--color-primary)', borderRadius: 'var(--radius-md)', marginBottom: '1rem', border: '1px solid var(--accent-border)' }}>
                    Select another product to compare with <strong>{compareList[0].name}</strong>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-6" style={styles.productsGrid}>
                  {filteredProducts.map((product, idx) => (
                    <ProductCard 
                      key={product.id} 
                      {...product} 
                      tag={idx === 0 ? "Top Pick" : "Recommended"}
                      onCompare={() => handleCompare(product)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          
        </div>
      </div>
      
      {compareList.length === 2 && (
        <CompareModal 
          product1={compareList[0]} 
          product2={compareList[1]} 
          onClose={closeCompare} 
        />
      )}
      
      <style>{`
        @media (min-width: 1024px) {
          .main-grid { grid-template-columns: 1fr 2fr !important; }
        }
        @media (max-width: 768px) {
          .products-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  toast: {
    position: 'fixed',
    top: '5rem',
    right: '2rem',
    backgroundColor: 'var(--color-primary)',
    color: 'white',
    padding: '1rem 1.5rem',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    boxShadow: 'var(--shadow-lg)',
    zIndex: 100,
    transition: 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    fontWeight: '500',
  },
  header: {
    marginBottom: '3rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  mainGrid: {
    gridTemplateColumns: '1fr',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    marginBottom: '1.5rem',
  },
  progressRow: {
    marginBottom: '1.25rem',
  },
  metricLabel: {
    fontWeight: '500',
    fontSize: '0.9rem',
  },
  metricValue: {
    fontWeight: '600',
    color: 'var(--color-text-muted)',
    fontSize: '0.9rem',
  },
  progressBarBg: {
    height: '8px',
    backgroundColor: 'var(--color-border)',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 1.5s ease-out',
  },
  explanationBox: {
    marginTop: '2rem',
    padding: '1rem',
    backgroundColor: 'var(--color-background)',
    borderLeft: '4px solid var(--color-primary)',
    borderRadius: '0 var(--radius-md) var(--radius-md) 0',
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start',
  },
  routineBlock: {
    padding: '1.25rem',
    backgroundColor: 'var(--color-background)',
    borderRadius: 'var(--radius-md)',
  },
  routineHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  routineList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    color: 'var(--color-text-muted)',
    fontSize: '0.95rem',
  },
  filterWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'var(--color-surface)',
    padding: '0.5rem 1rem',
    borderRadius: 'var(--radius-full)',
    border: '1px solid var(--color-border)',
  },
  select: {
    border: 'none',
    outline: 'none',
    backgroundColor: 'transparent',
    fontSize: '0.9rem',
    color: 'var(--color-text-main)',
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
  }
};
