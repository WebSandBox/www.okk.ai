# Contributing to OKK

## Development
1. Use Node.js 22 and npm.
2. Install dependencies with `npm install`.
3. Start with `npm run dev`.
4. Run all checks before opening a pull request:

```bash
npm run test
npm run typecheck
npm run build
```

## Pull requests
- Work on a branch; do not commit directly to `main`.
- Explain user-visible changes and include verification results.
- Add or update tests for behavior changes.
- Keep static export compatible with the GitHub Pages base path.
- Never commit credentials, tokens, private keys, or generated build output.
- Do not change production hosting, domains, or DNS in ordinary code contributions.
