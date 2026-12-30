# harsh111-bit.github.io

Source for my portfolio: **https://harsh111-bit.github.io**

Static Next.js 15 (App Router, `output: 'export'`) and TypeScript. All copy lives in [`src/content.ts`](src/content.ts), so updating the site means editing one file. Every push to `main` builds and deploys through GitHub Actions.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

The projects it links to: [Triage Desk](https://github.com/harsh111-bit/triage-desk), [Permit](https://github.com/harsh111-bit/permit) and [safe-limit](https://github.com/harsh111-bit/safe-limit).
