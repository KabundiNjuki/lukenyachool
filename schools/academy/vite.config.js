import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main:        resolve(__dirname, 'index.html'),
        about:       resolve(__dirname, 'about.html'),
        kindergarten: resolve(__dirname, 'kindergarten.html'),
        primary:     resolve(__dirname, 'primary.html'),
        activities:  resolve(__dirname, 'activities.html'),
        gallery:     resolve(__dirname, 'gallery.html'),
        admissions:  resolve(__dirname, 'admissions.html'),
        contact:     resolve(__dirname, 'contact.html'),
      },
    },
  },
});
