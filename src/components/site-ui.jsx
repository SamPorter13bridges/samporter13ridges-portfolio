import { Link, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

import Silk from './Silk';

export function Lightbox({ item, contextLabel = null, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!item) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  const isPortrait = (item.height ?? 0) > (item.width ?? 0);

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <button className="lightbox-nav lightbox-prev" onClick={(event) => { event.stopPropagation(); onPrev(); }} aria-label="上一张">
        ‹
      </button>
      <div className={`lightbox-panel ${isPortrait ? 'is-portrait' : 'is-landscape'}`} onClick={(event) => event.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="关闭预览">
          ×
        </button>
        <div className={`lightbox-artwork ${isPortrait ? 'is-portrait' : 'is-landscape'}`}>
          <img src={item.img} alt={item.title} className={`lightbox-image ${isPortrait ? 'is-portrait' : 'is-landscape'}`} />
        </div>
        <div className="lightbox-meta">
          {contextLabel ? <p className="lightbox-context">{contextLabel}</p> : null}
          <p className="lightbox-title">{item.title}</p>
          <p className="lightbox-subtitle">{item.meta}</p>
        </div>
      </div>
      <button className="lightbox-nav lightbox-next" onClick={(event) => { event.stopPropagation(); onNext(); }} aria-label="下一张">
        ›
      </button>
    </div>
  );
}

export function PageTransition({ children }) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div key={location.pathname} className="page-shell">
      <div className={`site-silk-bg ${isHome ? 'is-home' : 'is-inner'}`} aria-hidden="true">
        <Silk
          speed={5}
          scale={1}
          color="#7B7481"
          noiseIntensity={1.5}
          rotation={0}
        />
      </div>
      {children}
    </div>
  );
}

export function FadeInSection({ children, className = '' }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`fade-section ${isVisible ? 'is-visible' : ''} ${className}`}>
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
    <nav className={`glass-nav fixed top-0 w-full z-50 ${isCompact ? 'nav-compact' : ''}`}>
      <div className={`nav-inner ${isCompact ? 'nav-inner-compact' : ''}`}>
        <Link to="/" className="brand">
          SamPorter13ridges
        </Link>
        <div className="nav-links">
          <Link className={location.pathname === '/' ? 'active' : ''} to="/">
            首页
          </Link>
          <Link className={location.pathname === '/map' ? 'active' : ''} to="/map">
            足迹
          </Link>
          <Link className={location.pathname.startsWith('/gallery') ? 'active' : ''} to="/gallery">
            展览
          </Link>
          <Link className={location.pathname === '/project' ? 'active' : ''} to="/project">
            档案
          </Link>
          <Link className={location.pathname === '/about' ? 'active' : ''} to="/about">
            关于
          </Link>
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
          <a href="#">Instagram</a>
          <a href="#">Behance</a>
          <a href="#">联系我</a>
        </div>
      </div>
    </footer>
  );
}

export function ExhibitionSpecs({ specs }) {
  const specRows = [
    { label: '相机设备', value: specs.camera },
    { label: '镜头', value: specs.lens },
    { label: '焦段', value: specs.focalLength },
    { label: '快门', value: specs.shutter },
    { label: '光圈', value: specs.aperture },
    { label: 'ISO', value: specs.iso },
    { label: '文件编号', value: specs.fileId },
    { label: '关键词', value: specs.keywords }
  ];

  return specRows.map((spec) => (
    <div key={spec.label} className="exhibition-spec-line">
      <span className="exhibition-spec-label">{spec.label}</span>
      <span className="exhibition-spec-value">{spec.value}</span>
    </div>
  ));
}

export function ArchiveScroller({ photos, onOpen }) {
  const trackRef = useRef(null);
  const frameRef = useRef(0);
  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const activeRef = useRef(false);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      halfWidthRef.current = trackRef.current.scrollWidth / 2;
    };

    measure();
    window.addEventListener('resize', measure);

    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
      window.removeEventListener('resize', measure);
    };
  }, [photos]);

  const tick = () => {
    const node = trackRef.current;
    if (!node || !activeRef.current) return;

    offsetRef.current -= 0.65;
    if (Math.abs(offsetRef.current) >= halfWidthRef.current) {
      offsetRef.current = 0;
    }

    node.style.transform = `translateX(${offsetRef.current}px)`;

    frameRef.current = window.requestAnimationFrame(tick);
  };

  const handleEnter = () => {
    if (activeRef.current) return;
    activeRef.current = true;
    frameRef.current = window.requestAnimationFrame(tick);
  };

  const handleLeave = () => {
    activeRef.current = false;
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
  };

  return (
    <div className="archive-scroller-shell" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <div className="archive-scroller-viewport">
        <div ref={trackRef} className="archive-scroller-track">
          {[...photos, ...photos].map((photo, index) => (
            <button key={`${photo.id}-${index}`} className="archive-card" onClick={() => onOpen(photo.id)}>
              <div className="archive-image-wrap">
                <img src={photo.img} alt={photo.title} className="archive-image" />
              </div>
              <div className="archive-meta">
                <p className="archive-title">{photo.title}</p>
                <p className="archive-subtitle">{photo.location}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SocialIcon({ platform }) {
  if (platform === 'xiaohongshu') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="about-social-icon">
        <rect x="2" y="4" width="20" height="16" rx="4.5" className="about-social-icon-xhs-bg" />
        <path d="M6.8 8.8h2.7l-2.5 3.1h2.8l-2.6 3.3" className="about-social-icon-white-stroke" />
        <path d="M11.2 9.3h6" className="about-social-icon-white-stroke" />
        <path d="M11.2 12h5.2" className="about-social-icon-white-stroke" />
        <path d="M11.2 14.7h6" className="about-social-icon-white-stroke" />
      </svg>
    );
  }

  if (platform === 'douyin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="about-social-icon">
        <path
          d="M14 5v7.7a3.65 3.65 0 1 1-2.8-3.55V7.2c1.1.95 2.45 1.53 4.25 1.65"
          className="about-social-icon-douyin-shadow-cyan"
        />
        <path
          d="M14.7 4.4c.72 1.58 1.97 2.72 4.05 3.1"
          className="about-social-icon-douyin-shadow-red"
        />
        <path
          d="M14.3 4.7v7.7a3.65 3.65 0 1 1-2.8-3.55V6.9c1.08.95 2.42 1.53 4.2 1.65"
          className="about-social-icon-white-stroke"
        />
        <path d="M15 4.1c.72 1.58 1.97 2.72 4.05 3.1" className="about-social-icon-white-stroke" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="about-social-icon">
      <defs>
        <linearGradient id="instagramGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#feda75" />
          <stop offset="30%" stopColor="#fa7e1e" />
          <stop offset="60%" stopColor="#d62976" />
          <stop offset="82%" stopColor="#962fbf" />
          <stop offset="100%" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="url(#instagramGradient)" />
      <rect x="7.2" y="7.2" width="9.6" height="9.6" rx="3.1" className="about-social-icon-white-stroke" />
      <circle cx="12" cy="12" r="2.65" className="about-social-icon-white-stroke" />
      <circle cx="16.45" cy="7.65" r="0.8" className="about-social-icon-fill-white" />
    </svg>
  );
}
