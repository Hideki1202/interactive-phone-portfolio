import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { postsPlugin } from './plugins/posts';

// No GitHub Pages o site vive em /<repositório>/; o fluxo de deploy define BASE_PATH.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [postsPlugin(), react()],
});
