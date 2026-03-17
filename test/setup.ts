import { plugin } from 'bun';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register();

plugin({
  name: 'scss-mock',
  setup(build) {
    build.onLoad({ filter: /\.module\.scss$/ }, () => ({
      contents: 'export default new Proxy({}, { get: (_, key) => String(key) });',
      loader: 'js',
    }));
  },
});
