import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import ExhibitionSpecs from '../components/ExhibitionSpecs';
import FadeInSection from '../components/FadeInSection';
import { Footer, Navbar } from '../components/Layout';
import { exhibitionPhotos } from '../data/siteData';

export default function ExhibitionPage() {
  const navigate = useNavigate();
  const transitionTimers = useRef([]);
  const [currentPhotoId, setCurrentPhotoId] = useState(() => {
    const random = exhibitionPhotos[Math.floor(Math.random() * exhibitionPhotos.length)];
    return random.id;
  });
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => () => {
    transitionTimers.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const currentPhoto = exhibitionPhotos.find((photo) => photo.id === currentPhotoId) ?? exhibitionPhotos[0];

  const pickRandomPhoto = () => {
    if (isTransitioning) return;

    const remaining = exhibitionPhotos.filter((photo) => photo.id !== currentPhotoId);
    const next = remaining[Math.floor(Math.random() * remaining.length)] ?? exhibitionPhotos[0];
    setIsTransitioning(true);

    transitionTimers.current = [
      window.setTimeout(() => setCurrentPhotoId(next.id), 180),
      window.setTimeout(() => setIsTransitioning(false), 420)
    ];
  };

  return (
    <div className="page">
      <Navbar />
      <main className="main exhibition-main">
        <FadeInSection className="page-header exhibition-header">
          <h1>瞬 <span>间</span></h1>
          <p>有些照片适合被寻找，有些照片更适合被偶然遇见。</p>
          <div className="exhibition-actions">
            <button className="primary-button" onClick={pickRandomPhoto}>随机打开一张</button>
            <button className="secondary-button" onClick={() => navigate('/project')}>查看照片档案</button>
          </div>
        </FadeInSection>
        <section className="exhibition-stage">
          <div className={`exhibition-photo-shell ${isTransitioning ? 'is-transitioning' : ''}`}>
            <img src={currentPhoto.img} alt={currentPhoto.title} className="exhibition-photo" />
          </div>
        </section>
        <FadeInSection className="exhibition-story">
          <div className="exhibition-story-grid">
            <div>
              <p className="exhibition-label">当前照片</p>
              <h2 className="exhibition-title">{currentPhoto.title}</h2>
              <p className="exhibition-location">{currentPhoto.location}</p>
              <p className="exhibition-copy">{currentPhoto.story}</p>
            </div>
            <div className="exhibition-specs">
              <p className="exhibition-label">照片参数</p>
              <ExhibitionSpecs specs={currentPhoto.specs} />
              <button className="text-link-button" onClick={() => navigate('/map')}>去足迹页查看这张照片的地点</button>
            </div>
          </div>
        </FadeInSection>
      </main>
      <Footer />
    </div>
  );
}
