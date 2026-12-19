import { greenwoodPluginPostCss } from '@greenwood/plugin-postcss';

export default {
  prerender: true,
  staticExport: true,
  plugins: [
    greenwoodPluginPostCss({
      extendConfig: true
    })
  ]
};