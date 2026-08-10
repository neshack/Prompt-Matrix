import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // CRITICAL for Electron packaged app file:// protocol
  server: {
    port: 3000,
    host: true
  }
});
