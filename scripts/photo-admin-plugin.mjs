import path from 'node:path';

import {
  createPhoto,
  deletePhoto,
  getAdminBootstrap,
  updatePhoto
} from './photo-admin-store.mjs';

const BODY_LIMIT = 180 * 1024 * 1024;
const LOOPBACK_ADDRESSES = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);

function sendJson(response, status, data) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  response.end(JSON.stringify(data));
}

async function readJson(request) {
  const chunks = [];
  let size = 0;

  for await (const chunk of request) {
    size += chunk.length;
    if (size > BODY_LIMIT) throw new Error('上传文件过大，单次请求不能超过 180 MB');
    chunks.push(chunk);
  }

  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function isLocalRequest(request) {
  return LOOPBACK_ADDRESSES.has(request.socket.remoteAddress);
}

export function photoAdminPlugin() {
  let projectRoot = process.cwd();

  return {
    name: 'local-photo-admin',
    apply: 'serve',
    configResolved(config) {
      projectRoot = path.resolve(config.root);
    },
    handleHotUpdate(context) {
      const photosPath = path.join(projectRoot, 'src', 'data', 'photos.js');
      if (path.resolve(context.file) === photosPath) {
        // Keep the admin form mounted after a write. A manual page refresh still reads fresh data.
        return [];
      }
      return undefined;
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (!request.url?.startsWith('/api/admin/')) return next();
        if (!isLocalRequest(request)) {
          sendJson(response, 403, { error: '管理员 API 只允许从本机访问' });
          return;
        }

        const url = new URL(request.url, 'http://localhost');

        try {
          if (request.method === 'GET' && url.pathname === '/api/admin/bootstrap') {
            sendJson(response, 200, await getAdminBootstrap(projectRoot));
            return;
          }

          if (request.method === 'POST' && url.pathname === '/api/admin/photos') {
            sendJson(response, 201, await createPhoto(projectRoot, await readJson(request)));
            return;
          }

          const match = url.pathname.match(/^\/api\/admin\/photos\/([^/]+)$/);
          if (match && request.method === 'PUT') {
            sendJson(response, 200, await updatePhoto(projectRoot, decodeURIComponent(match[1]), await readJson(request)));
            return;
          }

          if (match && request.method === 'DELETE') {
            sendJson(response, 200, await deletePhoto(projectRoot, decodeURIComponent(match[1])));
            return;
          }

          sendJson(response, 404, { error: '未知管理员接口' });
        } catch (error) {
          console.error('[photo-admin]', error);
          sendJson(response, 400, { error: error.message || '管理员操作失败' });
        }
      });
    }
  };
}
