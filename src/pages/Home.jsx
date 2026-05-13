import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Settings, Droplets, Waves, Activity, Info } from 'lucide-react';
import { useSkin } from '../context/SkinContext';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const { simulatedCondition, setSimulatedCondition, clearData } = useSkin();

  const handleFile = (e) => {
    e.preventDefault();
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };

  const handleAnalyze = () => {
    if (selectedImage) {
      clearData();
      navigate('/analysis');
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-surface)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Hero Section (Pink Background) */}
      <section style={styles.heroSection}>
        <div className="container" style={styles.heroContainer}>
          
          {/* Left: Text Content */}
          <div style={styles.heroTextCol} className="animate-fade-in">
            <h1 style={styles.heroTitle}>AI Skincare<br/>Theme</h1>
            <p style={styles.heroSubtext}>
              Blend your process and modern your tech-medical professional.
            </p>
            <button 
              className="btn btn-primary" 
              style={styles.heroBtn}
              onClick={() => document.getElementById('file-upload').click()}
            >
              Analyze Now
            </button>
          </div>

          {/* Center: Face Image */}
          <div style={styles.heroImageCol} className="animate-slide-up delay-100">
            <img 
              src="/ai_face_mesh.png" 
              alt="AI Facial Analysis" 
              style={styles.heroImage}
            />
          </div>

          {/* Right: Upload Card */}
          <div style={styles.heroUploadCol} className="animate-slide-up delay-200">
            <div style={styles.uploadCard}>
              <div style={styles.uploadIconWrapper}>
                <Upload size={28} color="var(--color-text-main)" />
              </div>
              
              <h2 style={styles.uploadTitle}>Upload Your Photo</h2>
              <p style={styles.uploadSubtext}>Upload your photo for upload your photo</p>
              
              {/* Simulation Dropdown for demo functionality */}
              <select 
                style={styles.simulateSelect}
                value={simulatedCondition}
                onChange={(e) => setSimulatedCondition(e.target.value)}
              >
                <option value="Acne">Acne-Prone Simulation</option>
                <option value="Oily">Oily Simulation</option>
                <option value="Dry">Dry Simulation</option>
              </select>

              <input 
                id="file-upload"
                type="file" 
                accept="image/*" 
                style={{ display: 'none' }} 
                onChange={handleFile}
              />

              {!selectedImage ? (
                <button 
                  className="btn btn-primary" 
                  style={styles.uploadBtn}
                  onClick={() => document.getElementById('file-upload').click()}
                >
                  Select File
                </button>
              ) : (
                <button 
                  className="btn btn-primary" 
                  style={styles.uploadBtn}
                  onClick={handleAnalyze}
                >
                  Start Free Analysis
                </button>
              )}
            </div>
          </div>
          
        </div>
      </section>

      {/* Bottom Section (White Background) */}
      <section style={styles.resultsSection}>
        <div className="container">
          <h3 style={styles.resultsHeading}>Analysis Results</h3>
          
          <div className="grid" style={styles.resultsGrid}>
            
            {/* Card 1: How It Works */}
            <div style={styles.resultCard}>
              <div style={styles.cardIconBox}>
                <Info size={20} color="var(--color-text-main)" />
              </div>
              <h4 style={styles.cardTitle}>How It Works</h4>
              <p style={styles.cardDesc}>Make sometimes to watch your face and skin cares.</p>
            </div>

            {/* Card 2: Routine Builder */}
            <div style={styles.resultCard}>
              <div style={styles.cardIconBox}>
                <Settings size={20} color="var(--color-text-main)" />
              </div>
              <h4 style={styles.cardTitle}>Routine Builder</h4>
              <p style={styles.cardDesc}>Read the skin products about treat and your needs.</p>
            </div>

            {/* Card 3: OILY Status */}
            <div style={styles.resultCard}>
              <div style={styles.statusHeader}>
                <Droplets size={20} color="var(--color-text-main)" />
                <span style={styles.statusLabel}>OILY</span>
              </div>
              
              <div style={styles.barGroup}>
                <div style={styles.barRow}>
                  <span style={styles.barLabel}>Oily</span>
                  <div style={styles.barBg}><div style={{...styles.barFill, width: '80%'}} /></div>
                </div>
                <div style={styles.barRow}>
                  <span style={styles.barLabel}>Acne</span>
                  <div style={styles.barBg}><div style={{...styles.barFill, width: '40%'}} /></div>
                </div>
              </div>
            </div>

            {/* Card 4: Acne Status */}
            <div style={styles.resultCard}>
              <div style={styles.statusHeader}>
                <Waves size={20} color="var(--color-primary)" />
                <span style={{...styles.statusLabel, color: 'var(--color-primary)'}}>Acne</span>
              </div>
              
              <div style={styles.barGroup}>
                <div style={styles.barRow}>
                  <span style={styles.barLabel}>Acne</span>
                  <div style={styles.barBg}><div style={{...styles.barFill, width: '70%'}} /></div>
                </div>
                <div style={styles.barRow}>
                  <span style={styles.barLabel}>Wrinkles</span>
                  <div style={styles.barBg}><div style={{...styles.barFill, width: '20%'}} /></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .hero-container { flex-direction: column !important; align-items: center; text-align: center; }
          .hero-text-col, .hero-upload-col { width: 100% !important; align-items: center !important; }
          .results-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .results-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  heroSection: {
    backgroundColor: 'var(--color-hero-bg)',
    paddingTop: '6rem', // Account for navbar
    flex: 1,
    display: 'flex',
    alignItems: 'flex-end',
    overflow: 'hidden',
    position: 'relative',
  },
  heroContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingBottom: '2rem',
  },
  heroTextCol: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    zIndex: 2,
    maxWidth: '350px',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: '800',
    lineHeight: 1.1,
    color: 'var(--color-text-main)',
    marginBottom: '1rem',
    letterSpacing: '-0.03em',
  },
  heroSubtext: {
    fontSize: '1rem',
    color: 'var(--color-text-main)',
    marginBottom: '2rem',
    lineHeight: 1.5,
  },
  heroBtn: {
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    fontWeight: '600',
    borderRadius: '8px',
  },
  heroImageCol: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-end',
    position: 'relative',
    height: '400px',
  },
  heroImage: {
    height: '110%',
    objectFit: 'contain',
    position: 'absolute',
    bottom: -32, // Let it slightly overflow the container
    zIndex: 1,
    maskImage: 'linear-gradient(to top, transparent 0%, black 15%)',
    WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 15%)',
  },
  heroUploadCol: {
    flex: 1,
    display: 'flex',
    justifyContent: 'flex-end',
    zIndex: 2,
  },
  uploadCard: {
    backgroundColor: 'var(--color-surface)',
    padding: '3rem 2.5rem',
    borderRadius: '16px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    width: '100%',
    maxWidth: '320px',
  },
  uploadIconWrapper: {
    marginBottom: '1.5rem',
  },
  uploadTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
  },
  uploadSubtext: {
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
    marginBottom: '1.5rem',
    lineHeight: 1.4,
  },
  simulateSelect: {
    marginBottom: '1.5rem',
    padding: '0.5rem',
    borderRadius: '8px',
    border: '1px solid var(--color-border)',
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
    width: '100%',
    outline: 'none',
  },
  uploadBtn: {
    width: '100%',
    padding: '0.75rem',
    fontSize: '1rem',
    fontWeight: '600',
    borderRadius: '8px',
  },
  
  /* Bottom Section Styles */
  resultsSection: {
    backgroundColor: 'var(--color-background)',
    padding: '4rem 0',
    borderTop: '1px solid rgba(0,0,0,0.05)',
  },
  resultsHeading: {
    fontSize: '1.5rem',
    fontWeight: '800',
    marginBottom: '2rem',
  },
  resultsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1.5rem',
  },
  resultCard: {
    backgroundColor: 'var(--color-card-bg)',
    padding: '1.5rem',
    borderRadius: '16px',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '160px',
  },
  cardIconBox: {
    marginBottom: '1rem',
  },
  cardTitle: {
    fontSize: '1rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
  },
  cardDesc: {
    fontSize: '0.85rem',
    color: 'var(--color-text-muted)',
    lineHeight: 1.4,
  },
  statusHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  statusLabel: {
    fontWeight: '700',
    fontSize: '1rem',
    textTransform: 'uppercase',
  },
  barGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginTop: 'auto',
  },
  barRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  barLabel: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: 'var(--color-text-main)',
  },
  barBg: {
    width: '100%',
    height: '6px',
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: 'var(--color-primary)',
    borderRadius: '3px',
  }
};
