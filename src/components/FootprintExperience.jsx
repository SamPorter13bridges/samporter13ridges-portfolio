import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import Lightbox from './Lightbox';
import LocationPanel from './LocationPanel';
import MapArchiveMap from './MapArchiveMap';
import './MapArchive.css';

export default function FootprintExperience({ footprintLocations, mapArchiveCountries }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activePhoto, setActivePhoto] = useState(null);
  const panelRef = useRef(null);
  const scrollTimerRef = useRef(0);

  const countryId = searchParams.get('country');
  const locationId = searchParams.get('place');
  const activeLocation =
    footprintLocations.find((location) => location.id === locationId) ?? null;
  const inferredCountry = activeLocation
    ? mapArchiveCountries.find((country) =>
        country.locations.some((location) => location.id === activeLocation.id)
      )
    : null;
  const activeCountry =
    mapArchiveCountries.find((country) => country.id === countryId) ?? inferredCountry ?? null;

  const totalPhotoCount = useMemo(
    () =>
      new Set(footprintLocations.flatMap((location) => location.photos.map((photo) => photo.id))).size,
    [footprintLocations]
  );

  const featuredCountry = useMemo(
    () =>
      [...mapArchiveCountries].sort(
        (a, b) =>
          b.locations.reduce((total, location) => total + location.photos.length, 0) -
          a.locations.reduce((total, location) => total + location.photos.length, 0)
      )[0] ?? null,
    [mapArchiveCountries]
  );

  const locationPhotos = activeLocation?.photos ?? [];
  const activePhotoIndex = locationPhotos.findIndex((photo) => photo.id === activePhoto?.id);

  useEffect(() => () => window.clearTimeout(scrollTimerRef.current), []);

  const scrollPanelIntoView = () => {
    if (!window.matchMedia('(max-width: 1100px)').matches) return;
    window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const selectCountry = (country) => {
    setActivePhoto(null);
    setSearchParams({ country: country.id });
    scrollPanelIntoView();
  };

  const selectLocation = (country, location) => {
    setActivePhoto(null);
    setSearchParams({ country: country.id, place: location.id });
    scrollPanelIntoView();
  };

  const clearCountry = () => {
    setActivePhoto(null);
    setSearchParams({});
  };

  const backToCountry = () => {
    setActivePhoto(null);
    if (activeCountry) setSearchParams({ country: activeCountry.id });
  };

  const shiftPhoto = (direction) => {
    if (!locationPhotos.length || activePhotoIndex < 0) return;
    const nextIndex = (activePhotoIndex + direction + locationPhotos.length) % locationPhotos.length;
    setActivePhoto(locationPhotos[nextIndex]);
  };

  return (
    <>
      <section className="map-archive-section">
        <div className="map-archive-intro">
          <div>
            <span className="eyebrow">MAP ARCHIVE</span>
            <h1>回到按下快门的地方</h1>
          </div>
          <p>这些地点不是旅行清单，而是照片留下来的坐标。先选择一个国家，再走进具体的城市与影像。</p>
        </div>

        <div className="map-archive-layout">
          <MapArchiveMap
            countries={mapArchiveCountries}
            activeCountryId={activeCountry?.id ?? null}
            onSelectCountry={selectCountry}
          />
          <div ref={panelRef} className="map-archive-panel-anchor">
            <LocationPanel
              country={activeCountry}
              location={activeLocation}
              featuredCountry={featuredCountry}
              totalLocationCount={footprintLocations.length}
              totalPhotoCount={totalPhotoCount}
              onSelectCountry={selectCountry}
              onSelectLocation={selectLocation}
              onClearCountry={clearCountry}
              onBackToCountry={backToCountry}
              onOpenPhoto={setActivePhoto}
            />
          </div>
        </div>

        <button type="button" className="map-archive-link" onClick={() => navigate('/project')}>
          前往国家档案继续浏览
        </button>
      </section>

      <Lightbox
        item={activePhoto}
        contextLabel={activeLocation ? `${activeLocation.name} · ${locationPhotos.length} 张` : null}
        onClose={() => setActivePhoto(null)}
        onPrev={() => shiftPhoto(-1)}
        onNext={() => shiftPhoto(1)}
      />
    </>
  );
}
