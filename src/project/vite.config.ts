import { defineConfig } from 'vite';
import appSettings from './public/appsettings.json' with { type: 'json' };
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        tsconfigPaths: true,
    },
    base: '/',
    server: {
        port: Number(appSettings.Settings.port),
        proxy: {
            '/api': {
                target: appSettings.Settings.url,
                changeOrigin: true,
                secure: false,
                rewrite: (path) => path.replace(/^\/api/, ''),
            },
        },
    },
});
