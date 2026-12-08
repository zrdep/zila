import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// O build é gerado direto dentro do backend (Spring Boot), que serve os arquivos estáticos.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../backend/src/main/resources/static',
    emptyOutDir: true,
  },
  server: {
    proxy: { '/api': 'http://localhost:8080' },
  },
});
