import { existsSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    'import.meta.env.VITE_HAS_MUSIC': JSON.stringify(
      existsSync(new URL('./public/music.mp3', import.meta.url)),
    ),
  },
});
