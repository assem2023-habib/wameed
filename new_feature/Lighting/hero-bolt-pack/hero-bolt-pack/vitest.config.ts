import { defineConfig } from 'vitest/config';

// الاختبارات للدوال النقية فقط (بدون DOM ولا three)
export default defineConfig({
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
});
