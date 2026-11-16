import { readFileSync, existsSync } from 'node:fs'
import { Readable } from 'node:stream'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Local secrets for the Worker, same format Wrangler uses (KEY=value per line). Never committed.
function readDevVars() {
  if (!existsSync('.dev.vars')) return {}
  return Object.fromEntries(
    readFileSync('.dev.vars', 'utf8').split('\n')
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#') && line.includes('='))
      .map((line) => [line.slice(0, line.indexOf('=')).trim(), line.slice(line.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]),
  )
}

// Runs worker/index.js for /api/* during `npm run dev`, so the app and API share one origin like in production.
function workerApiInDev() {
  return {
    name: 'worker-api-in-dev',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url.startsWith('/api/')) return next()
        try {
          const { default: worker } = await server.ssrLoadModule('/worker/index.js')
          const request = new Request(`http://localhost${req.url}`, {
            method: req.method,
            headers: req.headers,
            body: ['GET', 'HEAD'].includes(req.method) ? undefined : Readable.toWeb(req),
            duplex: 'half',
          })
          const env = { ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY, ...readDevVars() }
          const response = await worker.fetch(request, env)
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), workerApiInDev()],
})
