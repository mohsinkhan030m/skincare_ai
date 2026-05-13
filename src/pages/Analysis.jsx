import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, ScanFace, Sparkles, Dna } from 'lucide-react';
import { useSkin } from '../context/SkinContext';

export default function Analysis() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const { simulatedCondition, generateRecommendations } = useSkin();

  const loadingSteps = [
    { text: "Scanning facial geometry...", icon: ScanFace },
    { text: "Analyzing skin texture and pores...", icon: Dna },
    { text: "Detecting acne and oil levels...", icon: ScanFace },
    { text: "Formulating personalized routine...", icon: Sparkles }
  ];

  useEffect(() => {
    // Progress through steps
    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev < loadingSteps.length - 1) return prev + 1;
        return prev;
      });
    }, 800);

    // Navigate to results after 3.5s
    const timer = setTimeout(() => {
      generateRecommendations(simulatedCondition);
      navigate('/results');
    }, 3500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [navigate, loadingSteps.length, simulatedCondition, generateRecommendations]);

  const CurrentIcon = loadingSteps[step].icon;

  return (
    <div style={styles.container}>
      <div className="card flex flex-col items-center justify-center animate-fade-in" style={styles.card}>
        <div style={styles.iconWrapper} className="animate-pulse">
          <CurrentIcon size={48} color="var(--color-primary)" />
        </div>
        
        <h2 style={styles.heading}>AI Analysis in Progress</h2>
        
        <div style={styles.progressContainer}>
          <div style={styles.progressBar}>
            <div 
              style={{
                ...styles.progressFill, 
                width: `${((step + 1) / loadingSteps.length) * 100}%`
              }} 
            />
          </div>
        </div>

        <p style={styles.text} className="animate-fade-in" key={step}>
          {loadingSteps[step].text}
        </p>

        <div style={styles.spinnerWrapper}>
          <Loader2 size={20} className="animate-spin" color="var(--color-text-muted)" />
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 'calc(100vh - 4rem)',
    padding: '2rem',
  },
  card: {
    width: '100%',
    maxWidth: '400px',
    padding: '3rem 2rem',
    textAlign: 'center',
  },
  iconWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '96px',
    height: '96px',
    backgroundColor: 'var(--color-background)',
    borderRadius: '50%',
    marginBottom: '1.5rem',
  },
  heading: {
    fontSize: '1.25rem',
    marginBottom: '2rem',
  },
  progressContainer: {
    width: '100%',
    marginBottom: '1rem',
  },
  progressBar: {
    height: '6px',
    backgroundColor: 'var(--color-border)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'var(--color-primary)',
    transition: 'width 0.5s ease-in-out',
  },
  text: {
    color: 'var(--color-text-muted)',
    fontSize: '0.9rem',
    marginBottom: '2rem',
    minHeight: '1.5rem',
  },
  spinnerWrapper: {
    marginTop: 'auto',
  }
};
