# Silk (jlhorton)

- **Next** → Unit Node at `/*` (via `unit-server.js` → `next-server.js`)
- **FastAPI** → `systemd --user` on `127.0.0.1:8000`
- Browser `/api/*` → Next rewrite → localhost

`unit-server.js` polyfills `appendHeader` for Unit’s incomplete Node HTTP adapter.

```bash
./deploy/silk/install-on-silk.sh
loginctl enable-linger jlhorton   # once
```

See [docs/silk-deploy.md](../../docs/silk-deploy.md).
