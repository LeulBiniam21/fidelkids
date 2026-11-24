import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { initDb } from './src/server/db.ts';
import { handleNodeMiddleware } from './src/server/api.ts';

function fidelKidsBackendPlugin() {
  return {
    name: 'fidelkids-backend-middleware',
    async configureServer(server: any) {
      // Initialize Turso / SQLite DB
      try {
        await initDb();
      } catch (e: any) {
        console.error('Database initialization warning:', e.message);
      }

      server.middlewares.use(handleNodeMiddleware);
    },
    async configurePreviewServer(server: any) {
      // Initialize Turso / SQLite DB for preview mode
      try {
        await initDb();
      } catch (e: any) {
        console.error('Database initialization warning:', e.message);
      }

      server.middlewares.use(handleNodeMiddleware);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), fidelKidsBackendPlugin()],
});
