import { defineConfig } from 'astro/config';

// Legacy Publii pages keep their exact URLs (/news.html and so on),
// so build.format is "preserve": foo.astro -> /foo.html, foo/index.astro -> /foo/.
export default defineConfig({
  site: 'https://eryxian.com',
  trailingSlash: 'ignore',
  build: { format: 'preserve' },
});
