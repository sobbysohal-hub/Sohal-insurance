import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { contentSecurityPolicy } from './config/securityHeaders.js'

const buildDate = process.env.SOHAL_BUILD_DATE || new Date().toISOString().slice(0, 10)

export default defineConfig({
  plugins: [react()],
  define: {
    "import.meta.env.SOHAL_BUILD_DATE": JSON.stringify(buildDate),
  },
  build: { sourcemap: false, assetsInlineLimit: 0 },
  preview: {
    headers: {
      "Content-Security-Policy": contentSecurityPolicy,
      "Strict-Transport-Security": "max-age=31536000",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(), gyroscope=(), magnetometer=(), serial=(), interest-cohort=()",
      "Cross-Origin-Opener-Policy": "same-origin",
      "X-Permitted-Cross-Domain-Policies": "none",
    },
  },
})
