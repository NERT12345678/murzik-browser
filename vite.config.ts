import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Конфигурация путей Мурзика для автономного запуска в EXE
export default defineConfig({
  plugins: [react()],
  base: './', 
});
