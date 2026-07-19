import { archiveCatalog, locationCatalog, mapArchiveCatalog } from './catalogs.js';
import { allPhotos } from './photos.js';

export { allPhotos };

export const homeMasonryItems = allPhotos.map(
  ({ id, img, url, width, height, title, meta }) => ({
    id,
    img,
    url,
    width,
    height,
    title,
    meta
  })
);

export const exhibitionPhotos = allPhotos;

export const footprintLocations = locationCatalog.map((location) => ({
  ...location,
  photos: allPhotos.filter((photo) => photo.locationId === location.id)
}));

export const mapArchiveCountries = mapArchiveCatalog.map((country) => ({
  ...country,
  locations: footprintLocations.filter((location) =>
    country.countries.includes(location.country)
  )
}));

export const archiveGroups = archiveCatalog.map((group) => ({
  ...group,
  photos: allPhotos.filter((photo) => photo.countryKey === group.id)
}));
