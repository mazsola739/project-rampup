import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	// Relative base + hash routing: the build works from any sub-path (e.g. GitHub Pages /project-rampup/).
	base: './',
	plugins: [react()],
	test: {
		environment: 'happy-dom',
		setupFiles: ['./src/test/setup.ts'],
		restoreMocks: true,
		unstubGlobals: true,
	},
});
