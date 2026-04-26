# Gestion Comercial Frontend

Frontend React + Vite para un sistema de gestion comercial multitenant orientado a comercios argentinos.

## Instalacion

```bash
npm install
cp .env.example .env
```

## Variables de entorno

Completa `.env` a partir de `.env.example`:

- `VITE_API_URL`
- `VITE_APP_NAME`
- `VITE_MERCADOPAGO_PUBLIC_KEY`
- `VITE_DEFAULT_LOCALE`
- `VITE_DEFAULT_CURRENCY`

## Desarrollo

```bash
npm run dev
```

## Estructura principal

```text
src/
  app/
  api/
  stores/
  layouts/
  pages/
  components/
  schemas/
  hooks/
  utils/
  styles/
```

## Flujo Git recomendado

```bash
git checkout -b chore/bootstrap-foundation
git checkout -b feat/auth-routing
git checkout -b feat/dashboard-products
git checkout -b feat/pos-cashier
git checkout -b feat/settings-print-payments
```

Commits sugeridos:

- `chore(frontend): bootstrap vite shell`
- `feat(auth): add login and protected routing`
- `feat(dashboard): add business dashboard and reports`
- `feat(products): add catalog and product form`
- `feat(pos): add point of sale and cash register base`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run test`

## Etapas de commit sugeridas

- `chore(frontend): bootstrap vite shell`
- `feat(auth): add login and protected routing`
- `feat(dashboard): add operational overview`
- `feat(pos): add sale point and print templates`
