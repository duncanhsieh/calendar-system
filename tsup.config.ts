import { defineConfig } from 'tsup';

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/lunar/index.ts',
    'src/solar/index.ts',
    'src/rabByung/index.ts',
    'src/sixtyCycle/index.ts',
    'src/festival/index.ts',
    'src/eightChar/index.ts',
    'src/culture/index.ts',
    'src/base/index.ts'
  ],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
});
