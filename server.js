const os = require("os");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (_req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo Node.js — PaaS Privée</title>
  <style>
    body {
      margin: 0; font-family: system-ui, sans-serif;
      background: #07130f; color: #f8fafc;
      min-height: 100vh; display: grid; place-items: center; padding: 1.5rem;
    }
    .card {
      max-width: 520px; width: 100%; background: #0f221b;
      border: 1px solid #1b4332; border-radius: 16px; padding: 2rem;
      box-shadow: 0 20px 50px rgba(0,0,0,.45);
    }
    .badge {
      display: inline-block; padding: .3rem .75rem; border-radius: 999px;
      background: rgba(34,197,94,.16); color: #4ade80; font-weight: 700; font-size: .8rem;
    }
    h1 { margin: .9rem 0 .5rem; font-size: 1.65rem; }
    p { color: #94a3b8; line-height: 1.6; }
    .meta {
      margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid #1b4332;
      font-family: monospace; font-size: .85rem; color: #cbd5e1;
    }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">● Node.js 20 + Express + Nginx</span>
    <h1>Application Node.js en ligne !</h1>
    <p>Déployée automatiquement sur Proxmox VE via Terraform et la plateforme PaaS privée.</p>
    <div class="meta">
      Host : ${os.hostname()}<br>
      Node.js : ${process.version}<br>
      Port interne : ${PORT} · Endpoint : /health
    </div>
  </div>
</body>
</html>`);
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", framework: "nodejs", node: process.version });
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server listening on http://127.0.0.1:${PORT}`);
});
