# BillKit
Customisable billing software for small businesses (Electron + optional Firebase).

## Publish it (no coding tools needed)
1. Create a **public** GitHub repository and upload everything in this folder. Check that `.github/workflows/build.yml` is there; if not, use Add file > Create new file, type that path and paste the contents.
2. **Actions > Build EXE > Run workflow**. In a few minutes the .exe appears under **Releases**.
3. **Settings > Pages > Deploy from a branch > main, /docs**. This is your landing page.

## Run on your own computer
Install Node.js LTS, then `npm install`, `npm start`. Build the .exe on Windows with `npm run dist` (output in `dist/`).

## Limits
Windows only. Each computer numbers its own bills, so give each a different prefix. Product and setting changes are not merged between computers.
