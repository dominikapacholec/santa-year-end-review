import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves the app from /<repo-name>/; the deploy workflow sets BASE_PATH.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  // Pre-bundle the libraries the SDK shares with the app up front, so the dev
  // server never re-optimizes mid-session and serves two copies of React.
  optimizeDeps: {
    include: ['react', 'react-dom', 'zustand', '@xyflow/react', '@workflowbuilder/sdk'],
  },
  build: {
    // The Workflow Builder SDK ships as one large bundle; that is expected here.
    chunkSizeWarningLimit: 2000,
  },
});
