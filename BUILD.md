# WebAxis

Run `npm run build` then `npm run validate` with Node installed. The build emits the complete Worker at `dist/server/index.js`. The production Worker is webaxis-studio on the webaxisoffui.workers.dev subdomain. Bind CONTACT_LIMITER as a Cloudflare rate limiter (60 requests per 60 seconds).
