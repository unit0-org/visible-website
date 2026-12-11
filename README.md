# Visible · website

See [AGENTS.md](AGENTS.md) for how it is built and the rules.

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm check     # types, source rules, tests
pnpm build     # dist/, then checks every page
```

## Before launch

- [ ] The client approved the copy, prices, look and stories
- [ ] `crm` in `src/config.ts`, and this site's address added in the CRM: the series' Landing page tab
- [ ] A test sign-up arrived in the CRM with its source
- [ ] `gtmId`, and its tags listed in the privacy policy
- [ ] The domain in `wrangler.jsonc`, `workers_dev: false`, then `isLaunched: true`
- [ ] Sitemap sent in Google Search Console
