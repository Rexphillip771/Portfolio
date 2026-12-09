import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  ...(isGitHubPages
    ? {
        site: 'https://rexphillip771.github.io',
        base: '/Portfolio',
      }
    : {}),
  vite: {
    plugins: [tailwindcss()],
  },
});