# Security policy

## Reporting a vulnerability

Please do not publish passwords, session cookies, tokens, or exploitable details in a public issue. Report security concerns privately to the repository owner using GitHub's private vulnerability reporting feature when available, or via the public contact email listed on the website without including secrets. Rotate any exposed credentials immediately.

## Deployment boundaries

- The profile read API is public by design. Never put private information in `data/profile.json`.
- Keep `.env` and persistent data outside version control. Use a strong unique admin password and a stable random session secret.
- LAN mode uses plaintext HTTP. Restrict access to trusted private networks; use HTTPS behind a trusted reverse proxy for internet-facing deployment.
- File-based state is single-instance only. Multiple server instances require shared storage and distributed concurrency control.
- Back up the data volume before upgrades or migrations.
