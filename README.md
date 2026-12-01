# OpenLearn Lab

OpenLearn Lab is a learning website with lessons, videos, books, chess, and tools for building projects.

## Run on Windows

Clone this repository, then open PowerShell in its folder and run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\server\server.ps1 -Port 8080
```

Open http://localhost:8080 in your browser. Press Ctrl+C in PowerShell to stop the server. The core site runs locally without cloud credentials. See the [local AI setup](server/local-ai/README.md) for optional runtimes.

## Edit the site

Start with [the code index](CODE-INDEX.md). The homepage is in `index.html`. Mugdho's Tutorial uses `mugdhos-tutorial.html`, the catalog in `js/content/videos/mugdhos-tutorial.js`, and media in `assets/tutorials/`.

Pull the latest main branch, create a branch for your change, test locally, and open a pull request. Collaborators with write access can push branches to this repository. Other contributors can fork it and submit a pull request.

## Build the public site

With Node.js installed, run `node scripts/build-vercel.mjs` to generate `public-site/`. Edit the source files and rebuild to update the generated pages. Production service credentials are configured separately.