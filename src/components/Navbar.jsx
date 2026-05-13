import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Skin Analysis', path: '/' },
    { name: 'Routine Builder', path: '/routine' },
    { name: 'Products', path: '/products' },
    { name: 'Profile', path: '/profile' }
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return location.pathname === path;
  };

  return (
    <header style={styles.header}>
      <div className="container" style={styles.container}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoText}>DERMA<span style={{color: 'var(--color-text-main)'}}>.AI</span></span>
        </Link>

        {/* Desktop Nav */}
        <nav style={styles.desktopNav} className="desktop-only">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              style={{
                ...styles.navLink,
                color: 'var(--color-text-main)',
              }}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          style={styles.mobileToggle} 
          onClick={() => setIsOpen(!isOpen)}
          className="mobile-only"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div style={styles.mobileNav}>
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              style={{
                ...styles.mobileNavLink,
                color: 'var(--color-text-main)',
                backgroundColor: isActive(link.path) ? 'rgba(0,0,0,0.05)' : 'transparent'
              }}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

      {/* Basic Media Query handling via inline styles workaround / basic CSS */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
        }
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
      `}</style>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: 'transparent',
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 50,
    paddingTop: '1rem',
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '4rem',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: '800',
    letterSpacing: '-0.025em',
    color: 'var(--color-primary)',
  },
  desktopNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '2.5rem',
  },
  navLink: {
    fontSize: '0.85rem',
    position: 'relative',
    padding: '0.5rem 0',
    fontWeight: '700',
    textTransform: 'capitalize',
    transition: 'opacity var(--transition-fast)',
  },
  mobileToggle: {
    color: 'var(--color-text-main)',
    padding: '0.5rem',
  },
  mobileNav: {
    display: 'flex',
    flexDirection: 'column',
    padding: '1rem',
    backgroundColor: 'var(--color-surface)',
    borderBottom: '1px solid var(--color-border)',
    position: 'absolute',
    top: '5rem',
    left: 0,
    width: '100%',
    boxShadow: 'var(--shadow-md)',
  },
  mobileNavLink: {
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-md)',
    fontSize: '1rem',
    fontWeight: '600',
  }
};
