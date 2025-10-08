# Render Protected API (template)

This repository is a **safe template** for deploying a small protected API to Render.com.
The intention is to keep sensitive logic on the server-side (so clients cannot directly
view or modify it) and to demonstrate a minimal, secure setup.

## What's included
- `server.js` - Minimal Express server with Helmet and rate-limiting.
- `package.json` - Dependencies and start script.
- `render.yaml` - Optional Render "infrastructure as code" file.
- `.gitignore`, `.env.example`

## Important safety & legal notes
- **Do NOT** use this template to deploy services that automate actions against third-party
  websites if doing so would violate those sites' Terms of Service, local laws, or platform rules.
- Keep secrets (like `API_KEY`) in Render environment variables — do not commit them to Git.
- Use authentication, rate-limiting and logging as needed.

## Deploy on Render (quick)
1. Create a GitHub repo and push these files (you can keep the repo private).
2. On Render, create a new **Web Service** and connect the repo & branch (e.g. `main`).
3. Set environment variables (e.g. `API_KEY`) in the Render dashboard.
4. Deploy.

## Local usage
1. `npm install`
2. `API_KEY=your-key node server.js`
3. `curl -H "x-api-key: your-key" -d '{"hello":"world"}' -H "Content-Type: application/json" http://localhost:10000/api/do-something

## License
Use as you wish but follow legal and platform rules.
