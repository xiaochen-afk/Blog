import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 部署到 <username>.github.io 根域名时默认为 "/"
// 部署到子路径仓库（如 <username>.github.io/blog）时，GitHub Actions 会自动注入 VITE_BASE_PATH
const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5172,
  },
  preview: {
    port: 5172,
  },
});
