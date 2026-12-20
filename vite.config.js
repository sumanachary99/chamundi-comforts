/* global process */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the hotel's own domain (public/CNAME), so the site sits at the
// root. Set VITE_BASE to build for a sub-path instead.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
});
