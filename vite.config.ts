import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' works for a user site, a project site (/repo/) and a custom domain.
export default defineConfig({ plugins: [react()], base: './' })
