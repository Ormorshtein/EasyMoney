// Cloudflare Pages Function: every /api/* request goes to the shared API handler.
// Everything else is served from dist/ as static files.
import { handleApi } from '../../worker/index.js'

export const onRequest = ({ request, env }) => handleApi(request, env)
