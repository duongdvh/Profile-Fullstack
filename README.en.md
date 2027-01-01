<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# Profile Fullstack · HACKATO

Express portfolio with API, protected editor and LAN access.


## Demo

<p align="center"><img src="docs/images/overview.svg" width="880" alt="Profile Fullstack · HACKATO"></p>

Concept illustration, not a screenshot.

Public demo URL: **[CẦN BỔ SUNG]**. Run locally using the instructions below.

## Table of contents

- [Introduction](#introduction)
- [Features](#features)
- [Technology](#technology)
- [System requirements and installation](#system-requirements-and-installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Directory structure](#directory-structure)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License and contact](#license-and-contact)

## Introduction

Backend portfolio for users who want to edit content through an interface instead of editing static code.

## Features

- Public data API and session/CSRF-protected admin.
- Bio, projects, plans, contacts and responsive UI.
- LAN access and Node.js/Docker deployment.

## Technology

Node.js 20+, Express 5, Helmet, session-file-store, HTML/CSS/JS.

## System requirements and installation

Node.js 20+, npm, Git. Windows/Linux/macOS:

```bash
git clone https://github.com/duongdvh/Profile-Fullstack.git
cd Profile-Fullstack
npm install
```

Copy `.env.example` to `.env`, set your own password/secret as below, then `npm start`. Open http://localhost:3000/.

## Usage

Open the site, use `/admin.html` to edit the profile after sign-in. Alternatively edit `data/profile.json`. On LAN, use server IP/port 3000; permit only trusted-network firewall access.

## Configuration

`.env`: `HOST`, `PORT`, `NODE_ENV`, `PUBLIC_ORIGIN` (exact HTTPS origin in production), `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `SESSION_SECRET`, optional `DATA_DIR`. Generate secret: `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"`. Never use example values or commit `.env`. Dockerfile and `render.yaml` exist; use persistent data/session storage and HTTPS reverse proxy publicly.

The daily visit display uses Vietnam time. The server starts with a random baseline of 20–100 and adds one visit per browser for the day. A random ID in browser storage avoids recounting reloads. The daily-visits.json file lives in DATA_DIR. Run one server process with persistent storage to keep the count across restarts.

The default featured projects in data/profile.json match the static Profile site. If an admin previously saved a profile to a separate DATA_DIR, that saved profile still takes precedence.

## Directory structure

- `server.js`
- `public/`
- `data/profile.json`
- `.env.example`
- `Dockerfile`
- `render.yaml`
- `deploy/`
- `SECURITY.md`
- `test/`

## Testing

```sh
npm test
```

## Roadmap

[CẦN BỔ SUNG] — official roadmap not confirmed.

## Contributing

Dedicated `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Open an issue or PR, keep the scope focused, verify changes and do not commit tokens or private data.

## FAQ

**Can it run on GitHub Pages?** No, Express required. **Secret exposed?** Rotate password/secret, review sessions and Git history; see SECURITY.md.

## License and contact

See the terms and scope in the [existing LICENSE](LICENSE). This documentation does not modify licensing or asset rights.

Repository owner / contact: [@duongdvh](https://github.com/duongdvh). Report issues via [Issues](https://github.com/duongdvh/Profile-Fullstack/issues).

**Detailed documentation before standardization:** [README.en.md](https://github.com/duongdvh/Profile-Fullstack/blob/c12dd48e4300270d3b725f3411d8ae860083192d/README.en.md). Retained for advanced instructions and prior conventions; recheck against current source.
