import { memo } from 'react';
import { geoNaturalEarth1 } from 'd3-geo';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import worldAtlas from 'world-atlas/countries-110m.json';

const naturalEarthProjection = geoNaturalEarth1()
  .translate([450, 260])
  .scale(160);

function MapArchiveMap({ countries, activeCountryId, onSelectCountry }) {
  return (
    <div className="map-archive-map-board">
      <ComposableMap
        width={900}
        height={520}
        projection={naturalEarthProjection}
        className="map-archive-map-svg"
        role="group"
        aria-label="摄影国家与地区世界地图"
      >
        <Geographies geography={worldAtlas}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography key={geo.rsmKey} geography={geo} className="map-archive-geography" />
            ))
          }
        </Geographies>

        {countries.map((country) => {
          const isActive = activeCountryId === country.id;

          return (
            <Marker key={country.id} coordinates={country.coordinates}>
              <g
                className={`map-archive-country-marker ${isActive ? 'is-active' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={`查看${country.title}的摄影地点`}
                onClick={() => onSelectCountry(country)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectCountry(country);
                  }
                }}
              >
                <rect className="map-archive-country-hit" x="-19" y="-19" width="38" height="38" />
                <path
                  className="map-archive-country-symbol"
                  d="M 0 -7 L 7 0 L 0 7 L -7 0 Z"
                />
                <text className="map-archive-country-code" x="12" y="3.5">
                  {country.code}
                </text>
                <text className="map-archive-country-label" textAnchor="middle" y="-17">
                  {country.title}
                </text>
              </g>
            </Marker>
          );
        })}
      </ComposableMap>
      <nav className="map-archive-country-rail" aria-label="选择摄影国家与地区">
        {countries.map((country) => (
          <button
            key={country.id}
            type="button"
            className={activeCountryId === country.id ? 'is-active' : ''}
            onClick={() => onSelectCountry(country)}
          >
            <span>{country.code}</span>
            {country.title}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default memo(MapArchiveMap);
