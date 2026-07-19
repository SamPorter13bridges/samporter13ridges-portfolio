import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

import { archiveCatalog, locationCatalog, mapArchiveCatalog } from '../src/data/catalogs.js';
import { allPhotos } from '../src/data/photos.js';

const errors = [];
const seenIds = new Set();
const seenImages = new Set();
const locationIds = new Set(locationCatalog.map((location) => location.id));
const countryIds = new Set(archiveCatalog.map((country) => country.id));
const locationCountries = new Set(locationCatalog.map((location) => location.country));
const requiredSpecFields = [
  'camera',
  'lens',
  'focalLength',
  'shutter',
  'aperture',
  'iso',
  'fileId',
  'keywords'
];

for (const photo of allPhotos) {
  const label = `照片 ${photo.id ?? '(无 ID)'}`;

  if (!photo.id || seenIds.has(photo.id)) errors.push(`${label}: ID 缺失或重复`);
  if (!photo.img || seenImages.has(photo.img)) errors.push(`${label}: 图片路径缺失或重复`);
  if (!photo.title) errors.push(`${label}: 缺少标题`);
  if (!locationIds.has(photo.locationId)) errors.push(`${label}: 无效地点 ${photo.locationId}`);
  if (!countryIds.has(photo.countryKey)) errors.push(`${label}: 无效国家 ${photo.countryKey}`);
  if (!(photo.width > 0) || !(photo.height > 0)) errors.push(`${label}: 图片尺寸无效`);
  if (photo.url !== photo.img) errors.push(`${label}: url 与 img 不一致`);

  const imagePath = photo.img ? path.join(process.cwd(), 'public', photo.img.replace(/^\//, '')) : '';
  if (!imagePath || !fs.existsSync(imagePath)) errors.push(`${label}: 文件不存在 ${photo.img}`);

  for (const field of requiredSpecFields) {
    if (!photo.specs?.[field]) errors.push(`${label}: specs.${field} 缺失`);
  }

  seenIds.add(photo.id);
  seenImages.add(photo.img);
}

for (const region of mapArchiveCatalog) {
  if (!region.id || !region.title || !region.code) {
    errors.push(`地图区域 ${region.id ?? '(无 ID)'}: 缺少必要信息`);
  }
  if (!Array.isArray(region.coordinates) || region.coordinates.length !== 2) {
    errors.push(`地图区域 ${region.id}: 坐标无效`);
  }
  for (const country of region.countries) {
    if (!locationCountries.has(country)) {
      errors.push(`地图区域 ${region.id}: 未知地点国家 ${country}`);
    }
  }
}

if (errors.length) {
  console.error(`照片数据检查失败（${errors.length} 项）：`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`照片数据检查通过：${allPhotos.length} 张照片，${locationCatalog.length} 个地点，${archiveCatalog.length} 个国家/地区。`);
