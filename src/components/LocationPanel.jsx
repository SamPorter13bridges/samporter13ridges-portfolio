function CountryOverview({ country, onSelectLocation, onClearCountry }) {
  const photoCount = country.locations.reduce((total, location) => total + location.photos.length, 0);

  return (
    <aside key={country.id} className="map-archive-panel is-country">
      <div className="map-archive-panel-head">
        <div>
          <p className="map-archive-panel-kicker">{country.code} / COUNTRY ARCHIVE</p>
          <h3>{country.title}</h3>
        </div>
        <button type="button" className="map-archive-clear" onClick={onClearCountry}>
          返回世界
        </button>
      </div>

      <p className="map-archive-panel-description">{country.description}</p>
      <div className="map-archive-stats">
        <div><strong>{country.locations.length}</strong><span>个地点</span></div>
        <div><strong>{photoCount}</strong><span>张照片</span></div>
      </div>

      <div className="map-archive-location-list" aria-label={`${country.title}地点列表`}>
        {country.locations.map((location, index) => (
          <button
            key={location.id}
            type="button"
            onClick={() => onSelectLocation(country, location)}
          >
            <span className="map-archive-location-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="map-archive-location-name">
              <strong>{location.name.replace(/^\S+\s/, '')}</strong>
              <small>{location.photos.length} photographs</small>
            </span>
            <span className="map-archive-location-arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

function LocationOverview({ country, location, onBackToCountry, onOpenPhoto }) {
  const coverPhoto = location.photos[0];

  return (
    <aside key={location.id} className="map-archive-panel is-location">
      <div className="map-archive-panel-head">
        <div>
          <p className="map-archive-panel-kicker">{country.code} / LOCATION</p>
          <h3>{location.name}</h3>
        </div>
        <button type="button" className="map-archive-clear" onClick={onBackToCountry}>
          返回{country.title}
        </button>
      </div>

      <p className="map-archive-photo-count">{location.photos.length} PHOTOGRAPHS</p>
      <p className="map-archive-panel-description">{location.description}</p>

      {coverPhoto ? (
        <figure className="map-archive-cover">
          <img src={coverPhoto.img} alt={coverPhoto.title} decoding="async" />
          <figcaption><small>代表作品</small><strong>{coverPhoto.title}</strong></figcaption>
        </figure>
      ) : null}

      <div className="map-archive-panel-actions">
        <button
          type="button"
          className="primary-button"
          onClick={() => coverPhoto && onOpenPhoto(coverPhoto)}
          disabled={!coverPhoto}
        >
          浏览这个地点的照片
        </button>
      </div>

      <div className="map-archive-film" aria-label={`${location.name}照片列表`}>
        {location.photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            className="map-archive-film-item"
            onClick={() => onOpenPhoto(photo)}
            aria-label={`查看${photo.title}`}
          >
            <img src={photo.img} alt="" loading="lazy" decoding="async" />
            <span>{photo.title}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

export default function LocationPanel({
  country,
  location,
  featuredCountry,
  totalLocationCount,
  totalPhotoCount,
  onSelectCountry,
  onSelectLocation,
  onClearCountry,
  onBackToCountry,
  onOpenPhoto
}) {
  if (location && country) {
    return (
      <LocationOverview
        country={country}
        location={location}
        onBackToCountry={onBackToCountry}
        onOpenPhoto={onOpenPhoto}
      />
    );
  }

  if (country) {
    return (
      <CountryOverview
        country={country}
        onSelectLocation={onSelectLocation}
        onClearCountry={onClearCountry}
      />
    );
  }

  return (
    <aside className="map-archive-panel map-archive-panel-empty">
      <p className="map-archive-panel-kicker">MAP ARCHIVE / 01</p>
      <h3>先选择一个国家</h3>
      <p className="map-archive-panel-description">
        地图只标记国家与地区。选择入口后，再从右侧进入城市、街道、山谷与旅途中的具体照片。
      </p>
      <div className="map-archive-stats">
        <div><strong>{totalLocationCount}</strong><span>个地点</span></div>
        <div><strong>{totalPhotoCount}</strong><span>张照片</span></div>
      </div>
      {featuredCountry ? (
        <button
          type="button"
          className="map-archive-recommendation"
          onClick={() => onSelectCountry(featuredCountry)}
        >
          <span>推荐起点</span>
          <strong>{featuredCountry.title}</strong>
          <small>{featuredCountry.locations.length} 个地点，点击进入</small>
        </button>
      ) : null}
    </aside>
  );
}
