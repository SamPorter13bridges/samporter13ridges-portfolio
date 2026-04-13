import { Route, Routes, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

import FootprintExperience from './components/FootprintExperience';
import Masonry from './components/Masonry';
import {
  ArchiveScroller,
  ExhibitionSpecs,
  FadeInSection,
  Footer,
  Lightbox,
  Navbar,
  PageTransition,
  SocialIcon
} from './components/site-ui';
import { archiveGroups, exhibitionPhotos, footprintLocations, homeMasonryItems } from './data/siteData';

const sampleItems = (items, count) => {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled.slice(0, count);
};

function Home() {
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
            <h1 className="hero-title stagger-item">
              安静发生
              <br />
              <span>的事</span>
            </h1>
            <p className="hero-text stagger-item">
              <span>Hi,这里是 SamPorter13ridges 的相册，我会在这里记录下我所拍摄的照片，欢迎光临。</span>
              <br />
              <span>“拍照，是等待世界在一瞬之间，长成你心里的样子”</span>
            </p>
            <div className="hero-actions stagger-item">
              <button className="primary-button" onClick={() => navigate('/gallery')}>
                随机进入展览
              </button>
              <button className="secondary-button" onClick={() => navigate('/map')}>
                进入足迹
              </button>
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

function Gallery() {
  const navigate = useNavigate();
  const [currentPhotoId, setCurrentPhotoId] = useState(() => {
    const random = exhibitionPhotos[Math.floor(Math.random() * exhibitionPhotos.length)];
    return random.id;
  });
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentPhoto =
    exhibitionPhotos.find((photo) => photo.id === currentPhotoId) ?? exhibitionPhotos[0];

  const pickRandomPhoto = () => {
    if (isTransitioning) return;

    const remaining = exhibitionPhotos.filter((photo) => photo.id !== currentPhotoId);
    const next = remaining[Math.floor(Math.random() * remaining.length)] ?? exhibitionPhotos[0];
    setIsTransitioning(true);

    window.setTimeout(() => {
      setCurrentPhotoId(next.id);
    }, 180);

    window.setTimeout(() => {
      setIsTransitioning(false);
    }, 420);
  };

  return (
    <div className="page">
      <Navbar />
      <main className="main exhibition-main">
        <FadeInSection className="page-header exhibition-header">
          <h1>
            瞬 <span>间</span>
          </h1>
          <p>
            有些照片适合被寻找，有些照片更适合被偶然遇见。
          </p>
          <div className="exhibition-actions">
            <button className="primary-button" onClick={pickRandomPhoto}>
              随机打开一张
            </button>
            <button className="secondary-button" onClick={() => navigate('/project')}>
              查看照片档案
            </button>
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
              <button className="text-link-button" onClick={() => navigate('/map')}>
                去足迹页查看这张照片的地点
              </button>
            </div>
          </div>
        </FadeInSection>
      </main>
      <Footer />
    </div>
  );
}

function Project() {
  const [archiveLightbox, setArchiveLightbox] = useState(null);
  const archiveCountryCount = archiveGroups.length;
  const archiveLocationCount = new Set(exhibitionPhotos.map((photo) => photo.location)).size;
  const archivePhotoCount = exhibitionPhotos.length;
  const latestArchiveLocation = exhibitionPhotos[exhibitionPhotos.length - 1]?.location ?? '更新中';
  const activeArchivePhoto = archiveLightbox?.photos?.[archiveLightbox.currentIndex] ?? null;

  const openArchiveGroup = (group, photoId = null) => {
    if (!group?.photos?.length) return;

    const currentIndex = photoId
      ? Math.max(group.photos.findIndex((photo) => photo.id === photoId), 0)
      : 0;

    setArchiveLightbox({
      groupId: group.id,
      groupTitle: group.title,
      photos: group.photos,
      currentIndex
    });
  };

  const shiftArchivePhoto = (direction) => {
    if (!archiveLightbox?.photos?.length) return;

    const total = archiveLightbox.photos.length;
    setArchiveLightbox((current) => {
      if (!current) return current;
      return {
        ...current,
        currentIndex: (current.currentIndex + direction + total) % total
      };
    });
  };

  return (
    <div className="page">
      <Navbar />
      <main className="main page-padding">
        <FadeInSection className="page-header">
          <h1>
            影像 <span>轨迹</span>
          </h1>
          <p>
            这里按国家与地区整理目前已经上传的照片。后续会陆续更新。
          </p>
          <div className="archive-overview">
            <p className="archive-overview-item">{archiveCountryCount} 个国家</p>
            <p className="archive-overview-item">{archiveLocationCount} 个地点</p>
            <p className="archive-overview-item">{archivePhotoCount} 张照片</p>
            <p className="archive-overview-item">最近更新：{latestArchiveLocation}</p>
          </div>
        </FadeInSection>
        <div className="archive-sections">
          {archiveGroups.map((group) => (
            <section key={group.id} className="archive-section">
              <div className="archive-section-head">
                <div className="archive-section-heading">
                  <p className="archive-group-label">{group.subtitle}</p>
                  <div className="archive-group-title-row">
                    <h2 className="archive-group-title">{group.title}</h2>
                    <button
                      type="button"
                      className="archive-view-all"
                      onClick={() => openArchiveGroup(group)}
                    >
                      查看全部
                    </button>
                  </div>
                </div>
                <p className="archive-group-count">{group.photos.length} 张照片</p>
              </div>
              <ArchiveScroller photos={group.photos} onOpen={(photoId) => openArchiveGroup(group, photoId)} />
            </section>
          ))}
        </div>
      </main>
      <Lightbox
        item={activeArchivePhoto}
        contextLabel={
          archiveLightbox ? `${archiveLightbox.groupTitle} · ${archiveLightbox.photos.length} 张` : null
        }
        onClose={() => setArchiveLightbox(null)}
        onPrev={() => shiftArchivePhoto(-1)}
        onNext={() => shiftArchivePhoto(1)}
      />
      <Footer />
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <Navbar />
      <main className="main page-padding">
        <section className="about-panel">
          <div className="about-panel-image-wrap">
            <img
              alt="Portrait"
              className="about-image"
              src="/profile/IMG_9021.jpg"
            />
          </div>
          <div className="about-copy">
            <span className="eyebrow">关于 我 | About me</span>
            <h1>
              一点自我介绍，
              <br />
              <span>也是我拍照的方式。</span>
            </h1>
            <p>
              Hi, 我是SamPorter13ridges，之所以叫这个名字是喜欢玩小岛秀夫的死亡搁浅系列，如今这个社会越来越原子化，大家也变得越来越冷漠，所以我想像Sam一样，通过照片将大家连接起来。
            </p>
            <p>
              我喜欢山脉、城市边缘、黄昏、夜色，也喜欢那些带有停顿感的时刻。这个网站会持续整理我的旅行影像、地点足迹，以及一张张被随机重新观看的照片。
            </p>
            <p>
              我的社交账号：
            </p>
            <div className="about-social-list">
              <a
                className="about-social-link"
                href="https://www.xiaohongshu.com/user/profile/62b5e2bb000000001902b491?xsec_token=YBD90Ipg4S3HI5my1tl2IoCityo389ivqsapCwky2Rn5c=&xsec_source=app_share&xhsshare=WeixinSession&appuid=62b5e2bb000000001902b491&apptime=1776005384&share_id=e2fb9ae4f593453aa859dc84daeb9a91"
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon platform="xiaohongshu" />
                <span>TWi1ighT</span>
              </a>
              <a
                className="about-social-link"
                href="https://v.douyin.com/r3uWbL1maUU/"
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon platform="douyin" />
                <span>SamPorter13ridges</span>
              </a>
              <a
                className="about-social-link"
                href="https://www.instagram.com/samporter_13ridges?igsh=cDU5c3d6czRhZjhq&utm_source=qr"
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon platform="instagram" />
                <span>samporter_13ridges</span>
              </a>
            </div>
            <p>
              我的设备：<br />
              SONY A7M4<br />
              SONY 24-70 GM2<br />
              SONY 70-200 GM2<br />
              SONY 14 GM<br />
              DJI Mini4 Pro<br />
              DJI Action6<br />
              DJI Pocket3<br />
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function MapView() {
  return (
    <div className="page">
      <Navbar />
      <main className="main page-padding">
        <FootprintExperience
          footprintLocations={footprintLocations}
        />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <PageTransition>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/project" element={<Project />} />
        <Route path="/about" element={<About />} />
        <Route path="/map" element={<MapView />} />
      </Routes>
    </PageTransition>
  );
}
