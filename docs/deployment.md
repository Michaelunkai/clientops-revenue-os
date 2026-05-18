# Deployment

Primary target:

`https://clientops-revenue-os-michaelunkai.netlify.app`

Commands:

```powershell
npm run verify
npx netlify-cli deploy --prod --site-name clientops-revenue-os-michaelunkai --json
```

If the global Netlify CLI is broken, use `npx netlify-cli`.

After deployment:

```powershell
$env:PLAYWRIGHT_BASE_URL="https://clientops-revenue-os-michaelunkai.netlify.app"
npm run test:e2e
```

Then update the GitHub homepage with the final URL.
