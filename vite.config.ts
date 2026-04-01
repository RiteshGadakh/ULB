import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@components': path.resolve(__dirname, 'src/components'),
            '@utils': path.resolve(__dirname, 'src/utils'),
            '@hooks': path.resolve(__dirname, 'src/hooks'),
            '@assets': path.resolve(__dirname, 'src/assets'),
            '@constant': path.resolve(__dirname, 'src/constant'),
            '@theme': path.resolve(__dirname, 'src/theme'),
            '@routes': path.resolve(__dirname, 'src/routes'),
            '@redux': path.resolve(__dirname, 'src/redux'),
            '@providers': path.resolve(__dirname, 'src/providers'),
            '@pages': path.resolve(__dirname, 'src/pages'),
            '@layout': path.resolve(__dirname, 'src/layout'),
        }
    },
    define: {
        __BUILD_TIME__: JSON.stringify(new Date().toISOString())
    },
    build: {
        outDir: 'dist',
        target: 'esnext',
        minify: 'esbuild',
        chunkSizeWarningLimit: 1000,
        rollupOptions: {
            output: {
                entryFileNames: 'assets/[hash].js',
                chunkFileNames: 'assets/[hash].js',
                assetFileNames: 'assets/[hash][extname]',
            }
        }
    },
    server: {
        hmr: {
            overlay: false
        }
    }

});
