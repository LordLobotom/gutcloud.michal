# Michal Gut — Solution Architect & Tech Lead

Personal portfolio for positioning Michal Gut as a solution architect / development team lead focused on ERP (SAP), integrations, data platforms, and MES/SCADA. The site is built with Next.js 16 and Tailwind CSS, then exported as static files for [michal.gutcloud.cz](https://michal.gutcloud.cz).

## Tech Stack

- Next.js 16 (app router, React 19)
- Tailwind CSS 4
- TypeScript (strict mode)
- Nginx + Cloudflare Tunnel
- IBM Plex Sans webfont via `next/font`

## Getting Started

1. Install dependencies once:

   ```bash
   pnpm install
   ```

2. Run the development server:

   ```bash
   pnpm dev
   ```

   The app runs on [http://localhost:3000](http://localhost:3000) with hot reload.

3. Lint and build before committing:

   ```bash
   pnpm lint
   pnpm build
   ```

## Deployment

Create the static production export:

```bash
pnpm build
```

The files are written to `out/`. Nginx serves that directory on `127.0.0.1:8080`, and the existing Cloudflare Tunnel routes `michal.gutcloud.cz` to that origin. Validate and reload the shared Nginx service after rebuilding. The Docker and Traefik files remain available as a fallback.

## Environment

Runtime secrets live in `.env` (not committed). `TRAEFIK_DOMAIN` defines the base domain for host rule labels.

## Contact

- Email: [emichalgut@gmail.com](mailto:emichalgut@gmail.com)
- LinkedIn: [linkedin.com/in/michal-gut-71791250](https://www.linkedin.com/in/michal-gut-71791250)
- GitHub: [github.com/LordLobotom](https://github.com/LordLobotom)
