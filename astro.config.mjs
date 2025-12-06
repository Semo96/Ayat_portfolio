// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless'; // <--- أضف هذا السطر

// https://astro.build/config
export default defineConfig({
    output: 'server', // Enable server-side rendering for API routes
    adapter: vercel(), // <--- أضف هذا السطر
});
