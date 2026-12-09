/* global process */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from https://<user>.github.io/chamundi-comforts/ until
// the hotel's own domain points here. On a custom domain, build with
// VITE_BASE=/ (and add public/CNAME).
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/chamundi-comforts/',
});
