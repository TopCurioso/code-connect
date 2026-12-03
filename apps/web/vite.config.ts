/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Security headers flagged by Lighthouse (best-practices "trust & safety").
 * Production hosting must send the same set (plus HSTS, which only makes sense over HTTPS).
 */
const baseSecurityHeaders = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
}

/** Full CSP for the production build. Google Fonts is the only third-party origin. */
const productionCsp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  // Imported SVGs (Logo, background symbols) are inlined as data: URIs.
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "require-trusted-types-for 'script'",
].join('; ')

/**
 * The dev server injects inline scripts (React Refresh preamble) and talks to the HMR
 * websocket, so it only gets the directives that don't affect scripts.
 */
const devCsp = ["object-src 'none'", "base-uri 'self'", "frame-ancestors 'none'"].join('; ')

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    headers: { ...baseSecurityHeaders, 'Content-Security-Policy': devCsp },
  },
  preview: {
    headers: { ...baseSecurityHeaders, 'Content-Security-Policy': productionCsp },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
