import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        academics: resolve(__dirname, 'academics.html'),
        campus: resolve(__dirname, 'campus-boarding.html'),
        activities: resolve(__dirname, 'activities.html'),
        admissions: resolve(__dirname, 'admissions.html'),
        news: resolve(__dirname, 'news.html'),
        contact: resolve(__dirname, 'contact.html'),
      }
    }
  }
})
