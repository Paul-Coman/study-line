# Study Line

A personal learning app for **coding-interview DSA** (in Kotlin) and **Android Automotive SDV**, with:

- a path of units and lessons, with step-by-step visuals, quizzes, key terms and progress (XP, streaks)
- a **Kotlin playground**: write a solution in the app, **Run** the examples, **Submit** against hidden tests (large inputs catch slow solutions and overflow)
- an **AI buddy** that reviews your approach like an interviewer, explains failing tests with hints instead of answers, and explains any text you highlight
- an installable **PWA**: lessons, quizzes and visuals work offline

```
 phone / laptop                        your VPS (docker compose)
┌──────────────────┐   HTTPS   ┌──────────┐   ┌──────────┐   ┌──────────────────────────┐
│ web/ (PWA)       │ ────────▶ │  Caddy   │──▶│   api    │──▶│ runner (no internet)     │
│ GitHub Pages or  │           │  :443    │   │ Node 22  │   │ kotlinc + test harnesses │
│ served by Caddy  │           └──────────┘   └────┬─────┘   └──────────────────────────┘
└──────────────────┘                               └──▶ Anthropic API (AI buddy)
```

| Part | What it does |
|---|---|
| `web/` | The app: one `index.html`, plus `sw.js` (offline) and `manifest.webmanifest` |
| `api/` | Auth (one shared token), `/api/run` → runner, `/api/coach` → AI model (streamed), `/api/state/*` progress/chat store (JSON files in `./data`) |
| `runner/` | Compiles your Kotlin with `kotlinc` and runs it against `runner/src/harness/Harness_<problem>.java` |

## Deploy

### 1. VPS (backend)

**Quickest (works from a phone SSH app):** after adding the DNS A record, run on the VPS:

```bash
curl -fsSL https://raw.githubusercontent.com/Paul-Coman/study-line/main/setup.sh | bash -s -- study.example.com
```

It checks DNS and ports, installs Docker if needed, generates `APP_TOKEN`, starts everything and prints the **server URL and token** to enter in the app. To enable the AI buddy, add `ANTHROPIC_API_KEY` and `COACH_MODEL` to `.env` later and run `docker compose up -d`.

**Manual:**

Requirements: Docker with the compose plugin, and a DNS name pointing at the VPS (e.g. `study.motogna.tech` → A record).

```bash
git clone https://github.com/Paul-Coman/study-line.git && cd study-line
cp .env.example .env
openssl rand -hex 24          # paste into APP_TOKEN in .env
nano .env                     # DOMAIN, APP_TOKEN, ALLOWED_ORIGINS (+ ANTHROPIC_API_KEY, COACH_MODEL for the AI buddy)
mkdir -p data && sudo chown 1000:1000 data
docker compose up -d --build  # first build downloads the Kotlin compiler (~100 MB)
curl https://$DOMAIN/api/health   # {"ok":true,"coach":true,...}
```

**Ports 80/443 already in use** (another reverse proxy on the VPS)? Set `HTTP_PORT=8081` and `HTTPS_PORT=8443` in `.env`, and in your existing proxy route the Study Line domain to `localhost:8081`. You can also remove the `caddy` service and proxy straight to the `api` container on port 3000.

### 2. App on GitHub Pages (free)

1. In the repo, go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or run the "Deploy app to GitHub Pages" workflow). The app is published at `https://paul-coman.github.io/study-line/`.
3. Keep `ALLOWED_ORIGINS=https://paul-coman.github.io` in the server's `.env`.

The VPS also serves the same app at `https://$DOMAIN/`, so Pages is optional.

### 3. Connect and install

Open the app, enter the server URL (`https://$DOMAIN`) and your `APP_TOKEN`, and tap **Connect**. Then install it:
- **Android (Chrome):** ⋮ → Install app
- **iPhone (Safari):** Share → Add to Home Screen

## Costs

- GitHub Pages: free for public repos.
- VPS: whatever you already pay. The runner is capped at 1 GB RAM and 2 CPUs.
- **AI buddy: Anthropic API usage is paid per token.** `COACH_PER_HOUR` caps calls per hour. Leave `ANTHROPIC_API_KEY` empty to run without the buddy (the tests still work).

## Security model

Single user. Every API call needs the `APP_TOKEN`. The runner executes arbitrary Kotlin, so it is isolated: no internet (`internal` network), read-only filesystem, non-root user, all capabilities dropped, memory/PID/CPU limits, one submission at a time. That's appropriate for your own code. **Don't** open it to other people without real per-user sandboxing (gVisor, Firecracker, or similar).

## Adding a problem

1. Add a lesson problem in `web/index.html` (`P.<id>` in the DSA course: statement, starter `fn`, hints).
2. Add `runner/src/harness/Harness_<id>.java`: function name, parameter types, a `reference()` solution, visible examples and hidden tests. Hidden tests with `null` expected values are computed by `reference()`.
3. Add a reference Kotlin solution in `runner/test/<id>.kt`. CI compiles it with the real `kotlinc` and requires it to pass every test.
4. On the VPS, run `git pull && docker compose up -d --build runner`.

Notes for solutions: keep the starter signature at the top level of the file, with no `package` line and no `main()`. `println` output is shown under the results.

## Local development

```bash
# API with a fake runner and no AI key
cd api && APP_TOKEN=devtoken-devtoken DATA_DIR=./.data ALLOWED_ORIGINS=http://localhost:8000 node server.js
# App
cd web && python3 -m http.server 8000
```

## Editing the app

The app is built from `src/` (CSS in `src/css`, engine and course content in `src/js`, Kotlin browser tests in `runner/playground`).

```
node tools/build.mjs   # writes web/index.html
node tools/check.mjs   # content checks (also run in CI)
```

Never edit `web/index.html` by hand: CI fails if it doesn't match `src/`.

## Credits

Tab bar and course icons: [Phosphor Icons](https://phosphoricons.com), MIT License, Copyright (c) 2023 Phosphor Icons.
