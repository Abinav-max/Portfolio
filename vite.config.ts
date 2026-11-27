import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'fs';
import path from 'path';

const portraitPath = 'C:/Users/Asus/.gemini/antigravity-ide/brain/baa18b1e-b8e7-46d9-8f63-0211c26b40d3/abinav_portrait_1789640201588.jpg';
const originalPath = 'C:/Users/Asus/.gemini/antigravity-ide/brain/baa18b1e-b8e7-46d9-8f63-0211c26b40d3/.user_uploaded/media_1789640131831.jpg';

try {
  const chosenPath = fs.existsSync(portraitPath) ? portraitPath : originalPath;
  if (fs.existsSync(chosenPath)) {
    fs.copyFileSync(chosenPath, path.resolve(import.meta.dirname, 'src/assets/about.jpg'));
    fs.copyFileSync(chosenPath, path.resolve(import.meta.dirname, 'public/abinav.jpg'));
    fs.copyFileSync(chosenPath, path.resolve(import.meta.dirname, 'src/assets/about.png'));
    fs.copyFileSync(path.resolve(import.meta.dirname, 'src/assets/watermark.png'), path.resolve(import.meta.dirname, 'public/watermark.png'));
    fs.copyFileSync(path.resolve(import.meta.dirname, 'src/assets/watermark.png'), path.resolve(import.meta.dirname, 'public/favicon.png'));
  }
} catch (err) {
  console.error('Portrait sync error:', err);
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
});