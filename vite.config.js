import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Detect GitHub Pages deployment (in GitHub Actions) vs Vercel / local / custom domain
const isGitHubPages = Boolean(process.env.GITHUB_ACTIONS && !process.env.VERCEL);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || (isGitHubPages ? '/tamilrockes/' : '/'),
})

