import DefaultTheme from 'vitepress/theme';
import './style.css';

export default {
  extends: DefaultTheme,
  async enhanceApp({ app }) {
    app.config.globalProperties.$version = __PKG_VERSION__;
    if (!import.meta.env.SSR) {
      await import('treadwheel/widget');
    }
  },
};
