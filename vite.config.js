import { defineConfig } from 'vite';
export default defineConfig({base:'/retro-reborn/',build:{rollupOptions:{input:{launcher:'index.html',play:'play.html'}}}});
