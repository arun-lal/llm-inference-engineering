# Interactive handbook

Node.js 20+ required. From repository root:

```bash
cd handbook
npm install
npm run start
```

Open the URL printed by Docusaurus (normally http://localhost:3000/llm-inference-engineering/). Production check: `npm run build`; preview: `npm run serve`. Dependencies are pinned at the framework level; commit the generated package-lock.json after a successful install. No public deployment is configured because the repository is private. The static playground is embedded in chapter pages and runs without a backend. All examples are illustrative, not benchmarks.
