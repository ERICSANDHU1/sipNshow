# SipNShow

Product and campaign website for an advertising-funded drinking water carton. See [project context](PROJECT_CONTEXT.md) and [engineering guidance](AGENTS.md).

Use Node 24 and npm. Run `npm ci`, then `npm run dev` and open http://localhost:3000. Check with `npm run lint`, `npx tsc --noEmit` and `npm run build`.

Homepage navigation targets sections until dedicated routes ship. Edit public assumptions and content in [site data](src/data/site.ts). No credentials required. Enquiries open a local email draft; nothing is submitted automatically.
