import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Silk = lazy(() => import('./Silk'));

export function PageTransition({ children }) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div key={location.pathname} className="page-shell">
      <div className={`site-silk-bg ${isHome ? 'is-home' : 'is-inner'}`} aria-hidden="true">
        <Suspense fallback={null}>
          <Silk speed={5} scale={1} color="#7B7481" noiseIntensity={1.5} rotation={0} />
        </Suspense>
      </div>
      {children}
    </div>
  );
}

export function Navbar() {
  const location = useLocation();
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsCompact(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`glass-nav ${isCompact ? 'nav-compact' : ''}`}>
      <div className={`nav-inner ${isCompact ? 'nav-inner-compact' : ''}`}>
        <Link to="/" className="brand">
          SamPorter13ridges
        </Link>
        <div className="nav-links">
          <Link className={location.pathname === '/' ? 'active' : ''} to="/">首页</Link>
          <Link className={location.pathname === '/map' ? 'active' : ''} to="/map">足迹</Link>
          <Link className={location.pathname === '/gallery' ? 'active' : ''} to="/gallery">展览</Link>
          <Link className={location.pathname === '/project' ? 'active' : ''} to="/project">档案</Link>
          <Link className={location.pathname === '/about' ? 'active' : ''} to="/about">关于</Link>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">SamPorter13ridges</div>
          <p className="footer-copy">© 2026 SamPorter13ridges. 保留所有权利。</p>
        </div>
        <div className="footer-links">
          <a
            href="https://www.instagram.com/samporter_13ridges"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          <Link to="/project">档案</Link>
          <Link to="/about">联系我</Link>
        </div>
      </div>
    </footer>
  );
}
