import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            '@templates': path.resolve(__dirname, './src/templates'),
            '@views': path.resolve(__dirname, './src/mvc/views'),
        },
    },
});