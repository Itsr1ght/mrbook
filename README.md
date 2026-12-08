# mrbook
Simple book management software developed using django

## Frontend development

The interface is a client-rendered Preact app. Vite bundles it for production
and serves it with hot reload during development.

Set `VITE_DEV_SERVER_URL=http://127.0.0.1:5173` in `.env`, then run both Vite
and Django together:

```sh
bun install
bun run dev:stack
```

For a production build, run `bun run build` before Django's `collectstatic`.

To build and run the container image, use `docker compose up --build`.
