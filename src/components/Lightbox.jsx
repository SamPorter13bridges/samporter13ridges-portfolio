import { useEffect } from 'react';

export default function Lightbox({ item, contextLabel = null, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!item) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  const orientation = (item.height ?? 0) > (item.width ?? 0) ? 'is-portrait' : 'is-landscape';

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <button
        className="lightbox-nav lightbox-prev"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
        aria-label="上一张"
      >
        ‹
      </button>
      <div className={`lightbox-panel ${orientation}`} onClick={(event) => event.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="关闭预览">
          ×
        </button>
        <div className={`lightbox-artwork ${orientation}`}>
          <img src={item.img} alt={item.title} className={`lightbox-image ${orientation}`} />
        </div>
        <div className="lightbox-meta">
          {contextLabel ? <p className="lightbox-context">{contextLabel}</p> : null}
          <p className="lightbox-title">{item.title}</p>
          <p className="lightbox-subtitle">{item.meta}</p>
        </div>
      </div>
      <button
        className="lightbox-nav lightbox-next"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        aria-label="下一张"
      >
        ›
      </button>
    </div>
  );
}
