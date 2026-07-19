import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Footer, Navbar } from '../components/Layout';
import Masonry from '../components/Masonry';
import { homeMasonryItems } from '../data/siteData';

const sampleItems = (items, count) => {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled.slice(0, count);
};

export default function HomePage() {
  const navigate = useNavigate();
  const [heroVisible, setHeroVisible] = useState(false);
  const [heroMasonryItems] = useState(() => sampleItems(homeMasonryItems, 10));

  useEffect(() => {
    const timer = window.setTimeout(() => setHeroVisible(true), 180);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="page">
      <Navbar />
      <main className="main">
        <section className="hero">
          <div className="hero-orb" />
          <div className={`hero-copy fade-section ${heroVisible ? 'is-visible' : ''}`}>
            <span className="eyebrow stagger-item">SamPorter13ridges — Keep on keeping on</span>
            <h1 className="hero-title stagger-item">安静发生<br /><span>的事</span></h1>
            <p className="hero-text stagger-item">
              <span>Hi,这里是 SamPorter13ridges 的相册，我会在这里记录下我所拍摄的照片，欢迎光临。</span>
              <br />
              <span>“拍照，是等待世界在一瞬之间，长成你心里的样子”</span>
            </p>
            <div className="hero-actions stagger-item">
              <button className="primary-button" onClick={() => navigate('/gallery')}>随机进入展览</button>
              <button className="secondary-button" onClick={() => navigate('/map')}>进入足迹</button>
            </div>
          </div>
          <div className={`hero-masonry-wrap ${heroVisible ? 'is-visible' : ''}`}>
            <Masonry
              items={heroMasonryItems}
              ease="power3.out"
              duration={0.6}
              stagger={0.05}
              animateFrom="bottom"
              scaleOnHover
              hoverScale={0.95}
              blurToFocus
              colorShiftOnHover={false}
              clickable={false}
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
