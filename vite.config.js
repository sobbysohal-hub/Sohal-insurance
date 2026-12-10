import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const buildDate = process.env.SOHAL_BUILD_DATE || new Date().toISOString().slice(0, 10)
const contentSecurityPolicy = "default-src 'self'; script-src 'self'; style-src 'self'; style-src-attr 'unsafe-inline'; font-src 'self'; img-src 'self' data:; frame-src 'self' https://www.google.com; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"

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
