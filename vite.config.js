import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { photoAdminPlugin } from './scripts/photo-admin-plugin.mjs';

export default defineConfig({
  plugins: [react(), photoAdminPlugin()]
});
