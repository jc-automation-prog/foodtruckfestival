# Foodtruck Festival Koewacht

Astro + React + GSAP website, geserveerd via nginx in Docker, achter Caddy (auto-HTTPS) op Hetzner.

## Lokaal

```
npm install
npm run dev
```

Inhoud (trucks, programma, sponsors, datum, e-mail): `src/data/site.ts`.
Foto's: zet ze in `public/gallery/` en vul `src` in bij `gallery`.
Aftermovie: zet `aftermovie.mp4` en `poster.jpg` in `public/video/`.

## Aftermovie maken (Remotion)

```
cd video
npm install
# foto's in video/public/ en namen invullen in defaultProps (src/Aftermovie.tsx)
npm run studio
npm run render:vertical   # 1080x1920 voor Reels/TikTok/Stories
npm run render:wide       # 1920x1080 voor Facebook/YouTube/website
```

## Deploy (Hetzner)

1. DNS: A-record `foodtruck.jc-data-automation.com` -> IP van de server.
2. Server (Docker + compose geïnstalleerd):
   ```
   mkdir -p /opt/foodtruckfestival && cd /opt/foodtruckfestival
   # kopieer deploy/docker-compose.yml en deploy/Caddyfile hierheen
   echo "GH_USER=<github-gebruiker-lowercase>" > .env
   ```
3. GitHub repo secrets: `SSH_HOST`, `SSH_USER`, `SSH_KEY` (private key van een deploy-user),
   `GHCR_PULL_TOKEN` (PAT met `read:packages`).
4. Push naar `main` -> image wordt gebouwd naar GHCR en op de server herstart.
