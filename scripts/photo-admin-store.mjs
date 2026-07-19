import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const PHOTO_EXPORT_PREFIX = 'export const allPhotos = ';
const ALLOWED_IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

function photosFile(projectRoot) {
  return path.join(projectRoot, 'src', 'data', 'photos.js');
}

function catalogsFile(projectRoot) {
  return path.join(projectRoot, 'src', 'data', 'catalogs.js');
}

function serializePhotos(photos) {
  return `${PHOTO_EXPORT_PREFIX}${JSON.stringify(photos, null, 2)};\n`;
}

function normalizePhoto(photo) {
  return {
    id: String(photo.id),
    img: photo.img,
    url: photo.img,
    width: Number(photo.width),
    height: Number(photo.height),
    title: String(photo.title ?? '').trim(),
    meta: String(photo.meta ?? '').trim(),
    location: String(photo.location ?? '').trim(),
    story: String(photo.story ?? '').trim(),
    specs: {
      camera: String(photo.specs?.camera ?? '').trim(),
      lens: String(photo.specs?.lens ?? '').trim(),
      focalLength: String(photo.specs?.focalLength ?? '').trim(),
      shutter: String(photo.specs?.shutter ?? '').trim(),
      aperture: String(photo.specs?.aperture ?? '').trim(),
      iso: String(photo.specs?.iso ?? '').trim(),
      fileId: String(photo.specs?.fileId ?? '').trim(),
      keywords: String(photo.specs?.keywords ?? '').trim()
    },
    locationId: String(photo.locationId ?? '').trim(),
    countryKey: String(photo.countryKey ?? '').trim()
  };
}

function validatePhoto(photo, locations, archives) {
  const errors = [];
  const required = ['title', 'meta', 'location', 'story', 'locationId', 'countryKey'];
  const requiredSpecs = [
    'camera',
    'lens',
    'focalLength',
    'shutter',
    'aperture',
    'iso',
    'fileId',
    'keywords'
  ];

  for (const field of required) {
    if (!photo[field]) errors.push(`缺少 ${field}`);
  }
  for (const field of requiredSpecs) {
    if (!photo.specs?.[field]) errors.push(`缺少 specs.${field}`);
  }
  if (!(photo.width > 0) || !(photo.height > 0)) errors.push('图片尺寸无效');
  if (!locations.some((location) => location.id === photo.locationId)) errors.push('地点无效');
  if (!archives.some((archive) => archive.id === photo.countryKey)) errors.push('国家档案无效');

  if (errors.length) throw new Error(errors.join('；'));
}

async function writePhotos(projectRoot, photos) {
  const target = photosFile(projectRoot);
  const temporary = `${target}.tmp`;
  await fs.writeFile(temporary, serializePhotos(photos), 'utf8');
  await fs.rename(temporary, target);
}

function safeFileName(fileName) {
  const extension = path.extname(fileName).toLowerCase();
  if (!ALLOWED_IMAGE_EXTENSIONS.has(extension)) {
    throw new Error('仅支持 JPG、JPEG、PNG、WebP 或 AVIF 图片');
  }

  const stem = path.basename(fileName, path.extname(fileName))
    .normalize('NFKD')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'photo';
  return `${stem}${extension}`;
}

async function uniqueDestination(directory, fileName) {
  const extension = path.extname(fileName);
  const stem = path.basename(fileName, extension);
  let candidate = fileName;
  let suffix = 2;

  while (true) {
    try {
      await fs.access(path.join(directory, candidate));
      candidate = `${stem}-${suffix}${extension}`;
      suffix += 1;
    } catch {
      return candidate;
    }
  }
}

export async function readPhotos(projectRoot) {
  const source = await fs.readFile(photosFile(projectRoot), 'utf8');
  const trimmed = source.trim();
  if (!trimmed.startsWith(PHOTO_EXPORT_PREFIX) || !trimmed.endsWith(';')) {
    throw new Error('photos.js 格式无法识别');
  }
  return JSON.parse(trimmed.slice(PHOTO_EXPORT_PREFIX.length, -1));
}

export async function readCatalogs(projectRoot) {
  const moduleUrl = `${pathToFileURL(catalogsFile(projectRoot)).href}?admin=${Date.now()}`;
  const module = await import(moduleUrl);
  return {
    locations: module.locationCatalog,
    archives: module.archiveCatalog
  };
}

export async function getAdminBootstrap(projectRoot) {
  const [photos, catalogs] = await Promise.all([readPhotos(projectRoot), readCatalogs(projectRoot)]);
  return { photos, ...catalogs };
}

export async function createPhoto(projectRoot, payload) {
  const { photos, locations, archives } = await getAdminBootstrap(projectRoot);
  const upload = payload.upload;
  if (!upload?.name || !upload?.base64) throw new Error('请选择要上传的图片');

  const uploadDirectory = path.join(projectRoot, 'public', 'travel');
  await fs.mkdir(uploadDirectory, { recursive: true });
  const fileName = await uniqueDestination(uploadDirectory, safeFileName(upload.name));
  const destination = path.join(uploadDirectory, fileName);
  const id = String(Math.max(0, ...photos.map((photo) => Number(photo.id) || 0)) + 1);
  const img = `/travel/${fileName}`;
  const photo = normalizePhoto({ ...payload.photo, id, img });
  validatePhoto(photo, locations, archives);

  await fs.writeFile(destination, Buffer.from(upload.base64, 'base64'));
  try {
    await writePhotos(projectRoot, [...photos, photo]);
  } catch (error) {
    await fs.unlink(destination).catch(() => {});
    throw error;
  }

  return photo;
}

export async function updatePhoto(projectRoot, id, changes) {
  const { photos, locations, archives } = await getAdminBootstrap(projectRoot);
  const index = photos.findIndex((photo) => photo.id === id);
  if (index < 0) throw new Error(`找不到照片 ${id}`);

  const photo = normalizePhoto({ ...photos[index], ...changes, id, img: photos[index].img });
  validatePhoto(photo, locations, archives);
  const nextPhotos = [...photos];
  nextPhotos[index] = photo;
  await writePhotos(projectRoot, nextPhotos);
  return photo;
}

export async function deletePhoto(projectRoot, id) {
  const photos = await readPhotos(projectRoot);
  const photo = photos.find((item) => item.id === id);
  if (!photo) throw new Error(`找不到照片 ${id}`);

  const relativeImagePath = photo.img.replace(/^\//, '');
  const source = path.resolve(projectRoot, 'public', relativeImagePath);
  const publicRoot = path.resolve(projectRoot, 'public');
  if (!source.startsWith(`${publicRoot}${path.sep}`)) throw new Error('图片路径不安全');

  const trashDirectory = path.join(projectRoot, '.photo-trash');
  const trashName = `${Date.now()}-${path.basename(source)}`;
  const trashPath = path.join(trashDirectory, trashName);
  let moved = false;

  try {
    await fs.access(source);
    await fs.mkdir(trashDirectory, { recursive: true });
    await fs.rename(source, trashPath);
    moved = true;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }

  try {
    await writePhotos(projectRoot, photos.filter((item) => item.id !== id));
  } catch (error) {
    if (moved) await fs.rename(trashPath, source).catch(() => {});
    throw error;
  }

  return { photo, trashPath: moved ? trashName : null };
}
