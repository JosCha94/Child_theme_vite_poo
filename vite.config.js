import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        'main-script': resolve(__dirname, 'src/js/main.js'),
        'main-style': resolve(__dirname, 'src/css/main.css'), // Cambiar de main.css a main.scss
      },
      external: ['jQuery'],
      globals: {
        jQuery: 'jQuery',
      },
      output: {
        entryFileNames: 'js/[name].js',
        assetFileNames: (assetInfo) => {
          const extension = assetInfo.name.split('.').pop();
          if (extension === 'css') return `css/${assetInfo.name}`;
          return assetInfo.name;
        },
      },
    },
    root: 'src',
  }
});
