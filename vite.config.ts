import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const resolvePath = (segment: string): string =>
  fileURLToPath(new URL(segment, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@app': resolvePath('./src/app'),
      '@features': resolvePath('./src/features'),
      '@lib': resolvePath('./src/lib'),
      '@pages': resolvePath('./src/pages'),
      '@services': resolvePath('./src/services'),
      '@templates': resolvePath('./src/templates'),
      '@ui-kit': resolvePath('./src/ui-kit'),
    },
  },
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
      generateScopedName: '[name]__[local]__[hash:base64:5]',
    },
  },
  build: {
    target: 'es2022',
  },
});
