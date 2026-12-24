import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    proxy: {
      // To test the reservation form locally: `npm run build`, then `npm run dev:forms`
      // (Cloudflare Pages Functions on port 8788) next to `npm run dev`.
      '/api': { target: 'http://localhost:8788', changeOrigin: false },
    },
  },
});
