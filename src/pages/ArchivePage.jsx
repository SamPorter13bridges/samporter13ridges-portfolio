import { useState } from 'react';

import ArchiveScroller from '../components/ArchiveScroller';
import FadeInSection from '../components/FadeInSection';
import { Footer, Navbar } from '../components/Layout';
import Lightbox from '../components/Lightbox';
import { archiveGroups, exhibitionPhotos } from '../data/siteData';

export default function ArchivePage() {
  const [lightbox, setLightbox] = useState(null);
  const activePhoto = lightbox?.photos?.[lightbox.currentIndex] ?? null;
  const locationCount = new Set(exhibitionPhotos.map((photo) => photo.location)).size;
  const latestLocation = exhibitionPhotos.at(-1)?.location ?? '更新中';

  const openGroup = (group, photoId = null) => {
    if (!group?.photos?.length) return;
    const currentIndex = photoId
      ? Math.max(group.photos.findIndex((photo) => photo.id === photoId), 0)
      : 0;
    setLightbox({ groupTitle: group.title, photos: group.photos, currentIndex });
  };

  const shiftPhoto = (direction) => {
    setLightbox((current) => {
      if (!current?.photos?.length) return current;
      return {
        ...current,
        currentIndex: (current.currentIndex + direction + current.photos.length) % current.photos.length
      };
    });
  };

  return (
    <div className="page">
      <Navbar />
      <main className="main page-padding">
        <FadeInSection className="page-header">
          <h1>影像 <span>轨迹</span></h1>
          <p>这里按国家与地区整理目前已经上传的照片。后续会陆续更新。</p>
          <div className="archive-overview">
            <p className="archive-overview-item">{archiveGroups.length} 个国家</p>
            <p className="archive-overview-item">{locationCount} 个地点</p>
            <p className="archive-overview-item">{exhibitionPhotos.length} 张照片</p>
            <p className="archive-overview-item">最近更新：{latestLocation}</p>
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
                    <button type="button" className="archive-view-all" onClick={() => openGroup(group)}>查看全部</button>
                  </div>
                </div>
                <p className="archive-group-count">{group.photos.length} 张照片</p>
              </div>
              <ArchiveScroller photos={group.photos} onOpen={(photoId) => openGroup(group, photoId)} />
            </section>
          ))}
        </div>
      </main>
      <Lightbox
        item={activePhoto}
        contextLabel={lightbox ? `${lightbox.groupTitle} · ${lightbox.photos.length} 张` : null}
        onClose={() => setLightbox(null)}
        onPrev={() => shiftPhoto(-1)}
        onNext={() => shiftPhoto(1)}
      />
      <Footer />
    </div>
  );
}
