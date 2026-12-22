import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // relative paths so the build works from any folder or host
  build: {
    minify: false, // readable output; switch to true for production if you prefer
  },
});
