export default function SocialIcon({ platform }) {
  if (platform === 'xiaohongshu') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="about-social-icon">
        <rect x="2" y="4" width="20" height="16" rx="4.5" className="about-social-icon-xhs-bg" />
        <path d="M6.8 8.8h2.7l-2.5 3.1h2.8l-2.6 3.3" className="about-social-icon-white-stroke" />
        <path d="M11.2 9.3h6M11.2 12h5.2M11.2 14.7h6" className="about-social-icon-white-stroke" />
      </svg>
    );
  }

  if (platform === 'douyin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="about-social-icon">
        <path d="M14 5v7.7a3.65 3.65 0 1 1-2.8-3.55V7.2c1.1.95 2.45 1.53 4.25 1.65" className="about-social-icon-douyin-shadow-cyan" />
        <path d="M14.7 4.4c.72 1.58 1.97 2.72 4.05 3.1" className="about-social-icon-douyin-shadow-red" />
        <path d="M14.3 4.7v7.7a3.65 3.65 0 1 1-2.8-3.55V6.9c1.08.95 2.42 1.53 4.2 1.65" className="about-social-icon-white-stroke" />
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
