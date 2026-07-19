import { useEffect, useRef } from 'react';

export default function ArchiveScroller({ photos, onOpen }) {
  const viewportRef = useRef(null);
  const frameRef = useRef(0);
  const activeRef = useRef(false);
  const directionRef = useRef(1);

  useEffect(() => () => {
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
  }, []);

  const tick = () => {
    const node = viewportRef.current;
    if (!node || !activeRef.current) return;

    const maxScroll = node.scrollWidth - node.clientWidth;
    if (maxScroll <= 0) {
      activeRef.current = false;
      return;
    }

    if (node.scrollLeft >= maxScroll - 1) directionRef.current = -1;
    if (node.scrollLeft <= 1) directionRef.current = 1;
    node.scrollLeft += 0.65 * directionRef.current;
    frameRef.current = window.requestAnimationFrame(tick);
  };

  const handleEnter = () => {
    if (activeRef.current) return;
    activeRef.current = true;
    frameRef.current = window.requestAnimationFrame(tick);
  };

  const handleLeave = () => {
    activeRef.current = false;
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
  };

  return (
    <div className="archive-scroller-shell" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <div ref={viewportRef} className="archive-scroller-viewport">
        <div className="archive-scroller-track">
          {photos.map((photo) => (
            <button key={photo.id} className="archive-card" onClick={() => onOpen(photo.id)}>
              <div className="archive-image-wrap">
                <img
                  src={photo.img}
                  alt={photo.title}
                  className="archive-image"
                  loading="lazy"
                  decoding="async"
                />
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
