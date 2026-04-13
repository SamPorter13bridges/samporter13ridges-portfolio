import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps';
import worldAtlas from 'world-atlas/countries-110m.json';

import { Lightbox } from './site-ui';

export default function FootprintExperience({ footprintLocations }) {
  const navigate = useNavigate();
  const [activeLocationId, setActiveLocationId] = useState(null);
  const [activePhoto, setActivePhoto] = useState(null);
  const [mapPosition, setMapPosition] = useState({ coordinates: [0, 15], zoom: 1 });
  const animationFrameRef = useRef(0);
  const targetPositionRef = useRef({ coordinates: [0, 15], zoom: 1 });
  const pendingResetRef = useRef(false);

  const activeLocation =
    footprintLocations.find((location) => location.id === activeLocationId) ?? null;

  const locationPhotos = activeLocation?.photos ?? [];

  const totalLocationCount = footprintLocations.length;
  const totalPhotoCount = new Set(
    footprintLocations.flatMap((location) => location.photos.map((photo) => photo.id))
  ).size;
  const featuredLocation =
    [...footprintLocations].sort((a, b) => b.photos.length - a.photos.length)[0] ?? null;
  const featuredCount = featuredLocation?.photos.length ?? 0;

  const activePhotoIndex = locationPhotos.findIndex((item) => item?.id === activePhoto?.id);

  const animateMapTo = (nextPosition, options = {}) => {
    const { clearActiveOnComplete = false } = options;
    targetPositionRef.current = nextPosition;
    pendingResetRef.current = clearActiveOnComplete;

    if (animationFrameRef.current) {
      window.cancelAnimationFrame(animationFrameRef.current);
    }

    const startPosition = {
      coordinates: [...mapPosition.coordinates],
      zoom: mapPosition.zoom
    };
    const startTime = performance.now();
    const duration = clearActiveOnComplete ? 1180 : 920;
    const easeInOutQuint = (t) => (t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2);

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = easeInOutQuint(progress);
      const [startLon, startLat] = startPosition.coordinates;
      const [targetLon, targetLat] = targetPositionRef.current.coordinates;
      const nextZoom = startPosition.zoom + (targetPositionRef.current.zoom - startPosition.zoom) * eased;

      setMapPosition({
        coordinates: [
          startLon + (targetLon - startLon) * eased,
          startLat + (targetLat - startLat) * eased
        ],
        zoom: nextZoom
      });

      if (progress < 1) {
        animationFrameRef.current = window.requestAnimationFrame(step);
        return;
      }

      animationFrameRef.current = 0;
      if (pendingResetRef.current) {
        setActiveLocationId(null);
        pendingResetRef.current = false;
      }
    };

    animationFrameRef.current = window.requestAnimationFrame(step);
  };

  const focusLocation = (location) => {
    setActiveLocationId(location.id);
    animateMapTo({
      coordinates: [location.lon, location.lat],
      zoom: 2.05
    });
  };

  const handleResetView = () => {
    animateMapTo({ coordinates: [0, 15], zoom: 1 }, { clearActiveOnComplete: true });
  };

  useEffect(() => () => {
    if (animationFrameRef.current) {
      window.cancelAnimationFrame(animationFrameRef.current);
    }
  }, []);

  const openRandomLocation = () => {
    const randomLocation = footprintLocations[Math.floor(Math.random() * footprintLocations.length)];
    if (!randomLocation) return;
    focusLocation(randomLocation);
  };

  const openRandomLocationPhoto = () => {
    if (!locationPhotos.length) return;
    const randomPhoto = locationPhotos[Math.floor(Math.random() * locationPhotos.length)];
    setActivePhoto(randomPhoto);
  };

  return (
    <>
      <section className="footprint-section">
        <div className="footprint-copy">
          <span className="eyebrow">MAP ARCHIVE</span>
          <h2 className="footprint-title">回到按下快门的地方</h2>
          <p className="footprint-text">
            这些地点不是旅行清单，而是照片留下来的坐标。你可以从地图进入影像，也可以先从收录最多的地点开始。
          </p>
        </div>

        <div className="footprint-layout">
          <div className="footprint-map-board footprint-map-board-large">
            <div className="footprint-map-frame">
              <ComposableMap
                projection="geoEqualEarth"
                projectionConfig={{ scale: 180 }}
                className="footprint-map-svg"
              >
                <ZoomableGroup
                  center={mapPosition.coordinates}
                  zoom={mapPosition.zoom}
                  disablePanning
                  disableZooming
                >
                  <Geographies geography={worldAtlas}>
                    {({ geographies }) =>
                      geographies.map((geo) => (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          className="footprint-geography"
                        />
                      ))
                    }
                  </Geographies>
                  {footprintLocations.map((location) => (
                    <Marker
                      key={location.id}
                      coordinates={[location.lon, location.lat]}
                      onClick={() => focusLocation(location)}
                    >
                      <g
                        className={`footprint-marker-group ${activeLocationId === location.id ? 'is-active' : ''}`}
                        transform={`scale(${1 / mapPosition.zoom})`}
                      >
                        <circle className="footprint-marker-pulse-circle" r="15" />
                        <circle className="footprint-marker-ring" r="8.6" />
                        <circle className="footprint-marker-core" r="4.6" />
                      </g>
                    </Marker>
                  ))}
                </ZoomableGroup>
              </ComposableMap>
            </div>
          </div>

          {activeLocation ? (
            <div key={activeLocation.id} className="footprint-card footprint-card-animated">
              <p className="footprint-card-label">PHOTO MAP</p>
              <p className="footprint-card-country">{activeLocation.country}</p>
              <h3 className="footprint-card-title">{activeLocation.name}</h3>
              <div className="footprint-card-stats">
                <div className="footprint-card-stat">
                  <span>收录照片</span>
                  <strong>{locationPhotos.length}</strong>
                </div>
                <div className="footprint-card-stat">
                  <span>浏览方式</span>
                  <strong>地点进入</strong>
                </div>
              </div>
              <p className="footprint-card-description">{activeLocation.description}</p>
              {locationPhotos[0] ? (
                <button className="footprint-featured-button" onClick={() => setActivePhoto(locationPhotos[0])}>
                  <img src={locationPhotos[0].img} alt={locationPhotos[0].title} className="footprint-featured-image" />
                  <div className="footprint-featured-copy">
                    <span>代表图像</span>
                    <strong>{locationPhotos[0].title}</strong>
                  </div>
                </button>
              ) : null}
              <div className="footprint-card-actions">
                <button className="primary-button" onClick={() => locationPhotos[0] && setActivePhoto(locationPhotos[0])}>
                  查看该地点作品
                </button>
                <button className="secondary-button" onClick={openRandomLocationPhoto}>
                  随机打开一张
                </button>
                <button className="secondary-button" onClick={handleResetView}>
                  返回地图总览
                </button>
              </div>

              <div className="footprint-photo-scroller">
                <div className="footprint-photo-grid">
                  {locationPhotos.map((photo) => (
                    <button
                      key={photo.id}
                      className="footprint-photo-button"
                      onClick={() => setActivePhoto(photo)}
                    >
                      <img src={photo.img} alt={photo.title} className="footprint-photo" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div key="footprint-default" className="footprint-card footprint-card-empty footprint-card-animated">
              <p className="footprint-card-label">PHOTO MAP</p>
              <p className="footprint-card-country">MAP ARCHIVE</p>
              <h3 className="footprint-card-title">从地图开始看照片</h3>
              <p className="footprint-card-description">
                这些标点对应我拍摄过的城市、街道、山谷与旅途。你可以按地点进入照片，也可以先从收录最多的地点开始。
              </p>
              <div className="footprint-card-stats">
                <div className="footprint-card-stat">
                  <span>已收录地点</span>
                  <strong>{totalLocationCount}</strong>
                </div>
                <div className="footprint-card-stat">
                  <span>已收录照片</span>
                  <strong>{totalPhotoCount}</strong>
                </div>
              </div>
              {featuredLocation ? (
                <div className="footprint-recommendation">
                  <span>推荐先看</span>
                  <strong>{featuredLocation.name}</strong>
                  <p>{featuredCount} 张照片，适合作为第一次进入这张地图的起点。</p>
                  <button
                    className="text-link-button footprint-recommendation-button"
                    onClick={() => focusLocation(featuredLocation)}
                  >
                    进入这个地点
                  </button>
                </div>
              ) : null}
              <div className="footprint-card-actions">
                <button className="primary-button" onClick={openRandomLocation}>
                  随机打开一个地点
                </button>
                <button className="secondary-button" onClick={handleResetView}>
                  查看全部地点
                </button>
              </div>
              <button
                className="text-link-button footprint-archive-link"
                onClick={() => navigate('/project')}
              >
                前往档案继续浏览
              </button>
            </div>
          )}
        </div>
      </section>

      <Lightbox
        item={activePhoto}
        onClose={() => setActivePhoto(null)}
        onPrev={() =>
          setActivePhoto(locationPhotos[(activePhotoIndex - 1 + locationPhotos.length) % locationPhotos.length])
        }
        onNext={() =>
          setActivePhoto(locationPhotos[(activePhotoIndex + 1) % locationPhotos.length])
        }
      />
    </>
  );
}
