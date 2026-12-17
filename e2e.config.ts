import { web } from '@e2e-dev/web';

export default {
  targets: [{ name: 'web', engine: web(), app: { url: new URL('./pages/index.html', import.meta.url).href } }],
};
