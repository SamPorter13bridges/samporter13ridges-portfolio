import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';

import './Masonry.css';

const MASONRY_QUERIES = [
  '(min-width:1500px)',
  '(min-width:1000px)',
  '(min-width:600px)',
  '(min-width:400px)'
];
const MASONRY_COLUMNS = [4, 3, 2, 2];

const useMedia = (queries, values, defaultValue) => {
  const getValue = () =>
    values[queries.findIndex((query) => window.matchMedia(query).matches)] ?? defaultValue;

  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(getValue());

    const handler = () => setValue(getValue());
    const mediaQueries = queries.map((query) => window.matchMedia(query));

    mediaQueries.forEach((mediaQuery) => mediaQuery.addEventListener('change', handler));
    return () => mediaQueries.forEach((mediaQuery) => mediaQuery.removeEventListener('change', handler));
  }, [queries, values, defaultValue]);

  return value;
};

const useMeasure = () => {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    if (!ref.current) return undefined;

    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });

    resizeObserver.observe(ref.current);
    return () => resizeObserver.disconnect();
  }, []);

  return [ref, size];
};

const preloadImages = async (urls) => {
  await Promise.all(
    urls.map(
      (src) =>
        new Promise((resolve) => {
          const image = new Image();
          image.src = src;
          image.onload = image.onerror = () => resolve();
        })
    )
  );
};

export default function Masonry({
  items,
  ease = 'power3.out',
  duration = 0.6,
  stagger = 0.05,
  animateFrom = 'bottom',
  scaleOnHover = true,
  hoverScale = 0.95,
  blurToFocus = true,
  colorShiftOnHover = false,
  onItemClick,
  clickable = true
}) {
  const columns = useMedia(
    MASONRY_QUERIES,
    MASONRY_COLUMNS,
    1
  );

  const [containerRef, { width }] = useMeasure();
  const [imagesReady, setImagesReady] = useState(false);
  const hasMounted = useRef(false);

  const getInitialPosition = (item) => {
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return { x: item.x, y: item.y };

    let direction = animateFrom;
    if (animateFrom === 'random') {
      const directions = ['top', 'bottom', 'left', 'right'];
      direction = directions[Math.floor(Math.random() * directions.length)];
    }

    switch (direction) {
      case 'top':
        return { x: item.x, y: -200 };
      case 'bottom':
        return { x: item.x, y: window.innerHeight + 200 };
      case 'left':
        return { x: -200, y: item.y };
      case 'right':
        return { x: window.innerWidth + 200, y: item.y };
      case 'center':
        return {
          x: containerRect.width / 2 - item.w / 2,
          y: containerRect.height / 2 - item.h / 2
        };
      default:
        return { x: item.x, y: item.y + 100 };
    }
  };

  useEffect(() => {
    let mounted = true;
    preloadImages(items.map((item) => item.img)).then(() => {
      if (mounted) setImagesReady(true);
    });
    return () => {
      mounted = false;
    };
  }, [items]);

  const grid = useMemo(() => {
    if (!width) return [];

    const colHeights = new Array(columns).fill(0);
    const columnWidth = width / columns;

    return items.map((item) => {
      const col = colHeights.indexOf(Math.min(...colHeights));
      const x = columnWidth * col;
      const height = (item.height / item.width) * columnWidth;
      const y = colHeights[col];

      colHeights[col] += height;
      return { ...item, x, y, w: columnWidth, h: height };
    });
  }, [columns, items, width]);

  useLayoutEffect(() => {
    if (!imagesReady) return undefined;

    grid.forEach((item, index) => {
      const selector = `[data-key="${item.id}"]`;
      const animationProps = {
        x: item.x,
        y: item.y,
        width: item.w,
        height: item.h
      };

      if (!hasMounted.current) {
        const initialPos = getInitialPosition(item);
        const initialState = {
          opacity: 0,
          x: initialPos.x,
          y: initialPos.y,
          width: item.w,
          height: item.h,
          ...(blurToFocus ? { filter: 'blur(10px)' } : {})
        };

        gsap.fromTo(selector, initialState, {
          opacity: 1,
          ...animationProps,
          ...(blurToFocus ? { filter: 'blur(0px)' } : {}),
          duration: 0.8,
          ease: 'power3.out',
          delay: index * stagger
        });
      } else {
        gsap.to(selector, {
          ...animationProps,
          duration,
          ease,
          overwrite: 'auto'
        });
      }
    });

    hasMounted.current = true;
    return undefined;
  }, [grid, imagesReady, stagger, animateFrom, blurToFocus, duration, ease]);

  const handleMouseEnter = (event, item) => {
    const element = event.currentTarget;
    const selector = `[data-key="${item.id}"]`;

    if (scaleOnHover) {
      gsap.to(selector, {
        scale: hoverScale,
        duration: 0.3,
        ease: 'power2.out'
      });
    }

    if (colorShiftOnHover) {
      const overlay = element.querySelector('.masonry-color-overlay');
      if (overlay) {
        gsap.to(overlay, {
          opacity: 0.3,
          duration: 0.3
        });
      }
    }
  };

  const handleMouseLeave = (event, item) => {
    const element = event.currentTarget;
    const selector = `[data-key="${item.id}"]`;

    if (scaleOnHover) {
      gsap.to(selector, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
    }

    if (colorShiftOnHover) {
      const overlay = element.querySelector('.masonry-color-overlay');
      if (overlay) {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.3
        });
      }
    }
  };

  const listHeight = grid.length
    ? Math.max(...grid.map((item) => item.y + item.h))
    : 0;

  return (
    <div ref={containerRef} className="masonry-list" style={{ height: listHeight || 720 }}>
      {grid.map((item) => (
        <div
          key={item.id}
          data-key={item.id}
          className={`masonry-item-wrapper ${clickable ? 'is-clickable' : 'is-static'}`}
          onClick={() => {
            if (!clickable) return;
            if (onItemClick) {
              onItemClick(item);
              return;
            }
            window.open(item.url, '_blank', 'noopener');
          }}
          onMouseEnter={(event) => handleMouseEnter(event, item)}
          onMouseLeave={(event) => handleMouseLeave(event, item)}
        >
          <div className="masonry-item-img" style={{ backgroundImage: `url(${item.img})` }}>
            <div className="masonry-item-overlay" />
            <div className="masonry-item-info">
              <p className="masonry-item-title">{item.title ?? item.id}</p>
              <p className="masonry-item-meta">{item.meta ?? 'Open Preview'}</p>
            </div>
            {colorShiftOnHover && (
              <div className="masonry-color-overlay" />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
