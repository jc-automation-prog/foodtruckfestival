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

Draait op k3s (Traefik + cert-manager) in de namespace `foodtruckfestival`. Manifest: `k8s/foodtruckfestival.yaml`.

1. DNS: A-record `foodtruck.jc-data-automation.com` -> `37.27.85.64`. Daarna haalt cert-manager het certificaat op.
2. Eenmalig: `kubectl apply -f k8s/foodtruckfestival.yaml` op de server.
3. GitHub repo secrets: `SSH_HOST` (`37.27.85.64`), `SSH_USER` (`root`) en `SSH_KEY` (private deploy-sleutel).
   Die sleutel kan op de server door een forced command enkel `rollout restart deployment/web` in deze namespace uitvoeren.
4. Het GHCR-package `foodtruckfestival` moet publiek zijn, anders kan de cluster de image niet ophalen.
5. Push naar `main` -> image wordt gebouwd naar GHCR en de deployment herstart.
