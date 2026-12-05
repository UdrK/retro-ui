import { copyFileSync, mkdirSync } from 'node:fs';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  sourcemap: true,
  external: ['react', 'react-dom'],
  onSuccess: async () => {
    copyFileSync('src/styles/styles.css', 'dist/styles.css');
    mkdirSync('dist/fonts', { recursive: true });
    copyFileSync('src/styles/fonts/ocrab.woff2', 'dist/fonts/ocrab.woff2');
    copyFileSync('src/styles/fonts/fsex300.woff2', 'dist/fonts/fsex300.woff2');
  },
});
