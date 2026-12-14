import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(({command}) => {
  let resolvedBase = '/';

  return {
    base: command === 'build' ? './' : '/',
    plugins: [
      react(),
      tailwindcss(),
      // Makes public asset paths portable across root (/) and subfolder (/godrej-epoque-neopolis/) deploys,
      // generates static /thank-you/index.html route, and removes unused raw PNG/JPG/PDF duplicates from dist/.
      {
        name: 'optimize-dist-and-thank-you-route',
        configResolved(config) {
          if (config.base === './' || config.base === '.') {
            resolvedBase = './';
          } else {
            resolvedBase = config.base.endsWith('/') ? config.base : `${config.base}/`;
          }
        },
        transformIndexHtml(html) {
          if (resolvedBase === '/') return html;
          return html.replace(
            /(href|content)="\/(assets\/aistudio|images)\//g,
            `$1="${resolvedBase}$2/`
          );
        },
        generateBundle(_options, bundle) {
          if (resolvedBase === '/') return;
          const cssPrefix = resolvedBase === './' ? '../' : resolvedBase;
          for (const item of Object.values(bundle)) {
            if (item.type === 'asset' && item.fileName.endsWith('.css')) {
              const source = typeof item.source === 'string' ? item.source : item.source.toString();
              item.source = source.replace(
                /url\((['"]?)\/(assets\/aistudio|images)\//g,
                `url($1${cssPrefix}$2/`
              );
            }
          }
        },
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Serve /thank-you cleanly with HTTP 200 on static hosts & deployments
          const distIndex = path.join(distDir, 'index.html');
          const thankYouDir = path.join(distDir, 'thank-you');
          if (fs.existsSync(distIndex)) {
            fs.mkdirSync(thankYouDir, {recursive: true});
            let thankYouHtml = fs.readFileSync(distIndex, 'utf8');
            if (resolvedBase === './') {
              thankYouHtml = thankYouHtml.replace(/(src|href|content)="\.\//g, '$1="../');
            }
            fs.writeFileSync(path.join(thankYouDir, 'index.html'), thankYouHtml);
          }

          // Prune unused multi-megabyte raw source PNG/JPG/PDF assets from dist/
          const pruneDirs = [
            path.join(distDir, 'assets', 'aistudio'),
            path.join(distDir, 'images'),
          ];
          for (const dir of pruneDirs) {
            if (!fs.existsSync(dir)) continue;
            for (const entry of fs.readdirSync(dir)) {
              if (/\.(png|jpg|jpeg|pdf)$/i.test(entry)) {
                fs.rmSync(path.join(dir, entry), {force: true});
              }
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
