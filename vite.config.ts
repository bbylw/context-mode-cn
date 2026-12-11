import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  // GitHub Pages 自定义域部署在根路径，资产使用绝对路径
  base: '/',
  build: {
    // 文档正文按页懒加载：细粒度分块 + 长期缓存友好命名
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react')) return 'vendor-react';
          if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
          return undefined;
        },
      },
    },
  },
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
  lint: {
    ignorePatterns: ['dist/**', 'node_modules/**'],
  },
  fmt: {
    semi: true,
    singleQuote: true,
    // README.md 与上游 main 分支保持逐字一致，禁止格式化改动
    ignorePatterns: ['dist/**', 'node_modules/**', 'README.md'],
  },
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
