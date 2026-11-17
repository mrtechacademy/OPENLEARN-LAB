# Running and releasing OPENLEARN LAB

## Local website

Run `start-server.bat` and open [localhost:8080](http://localhost:8080/). The Windows server handles accounts, progress, feedback and scores. The starter also loads the private Vilox model. Sign in with a verified device to use **Call AI** in English or Bangla. The calling service processes speech and replies on this computer. [Private AI setup](server/local-ai/README.md)

The first account in a new data directory becomes the admin. Save its recovery code and use the admin dashboard to check accounts, reports and backups. The dashboard’s cloud AI status refers to a separate hosted feature. Check Vilox by opening **Call AI** on the local site.

## Backup and restore

Use **Admin → Back up all data** to download accounts, feedback, scores and saved progress. Keep this file private. It contains account records and password hashes. Existing sessions, verified devices and server configuration are excluded from this export.

Restore an export to a new folder and start a separate local instance to verify it. Run these commands from the project folder in PowerShell.

```powershell
powershell -NoProfile -File .\server\restore-backup.ps1 -Backup "C:\Backups\openlearn-backup.json" -Destination "C:\Backups\openlearn-restore"
powershell -NoProfile -File .\server\server.ps1 -Port 8092 -DataPath "C:\Backups\openlearn-restore"
```

Open [localhost:8092](http://localhost:8092/). Use the saved recovery code to verify the new device, then check the restored progress. For a complete machine recovery, also keep an offline copy of the private server data directory and record the runtime files and configuration used by the installation.

## Google sign-in

In Google Cloud, use a Web application OAuth client. Add `http://localhost` and `http://localhost:8080` as two separate Authorized JavaScript origins. Add the exact HTTPS origin when there is a production domain. Origins omit the page path and trailing slash. In testing mode, add the intended test users. [Google Identity Services setup](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid)

Save the public Client ID under **Admin → Google sign-in setup**, or set `GOOGLE_CLIENT_ID` on the server. Test the Google button on each approved origin using a test account. Rotate any provider credential previously shared outside its private configuration in the provider’s console.

## Temporary preview

`go-online.bat` starts a separate demo on port 8082 using `server/preview-data` and asks before starting a public Cloudflare quick tunnel. Use disposable demo accounts and keep the generated address limited to the intended test group. The demo closes to visitors when the tunnel stops. The private Vilox endpoints refuse requests from preview mode or forwarded requests.

## Vercel build

This build serves the public learning site. It includes lessons, quizzes, the book library, builders and chess against the bot or on one device. Reading and lesson progress use local browser storage. The Windows API, account data, local AI runtime and private files stay outside the build.

From the project root, run `node scripts/build-vercel.mjs`. The result is in `public-site/`. The `vercel.json` file sets the build command and output directory for a Vercel project with Framework Preset set to Other. From an authenticated Vercel CLI, use `vercel deploy` for a preview. Run `vercel deploy --prod` after checking the preview. [Vercel deployment guide](https://vercel.com/docs/deployments)

The public build leaves sign-in, account sync, online chess rooms and Vilox voice unavailable. Those features require a deployed API and persistent storage. Google sign-in also requires an approved HTTPS origin. Use the local Windows version for those features today.

## Before a public release

- Pick a production host, a database, and an HTTPS domain. Rehearse migrating a sample of JSON data and restoring it before using live accounts.
- Verify OAuth on the production origin, keep configuration private, and set up monitoring, backups and rollback.
- Review privacy and child-safety requirements with the site owner. Review an eligible AI provider or a separate self-hosted setup for public use.
- Verify real microphones, Bangla recognition, accessibility, lesson accuracy and external media before opening sign-ups. Run the site on staging under the expected traffic.
