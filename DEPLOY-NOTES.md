# Deploying this to the VPS

Written at the end of the session. Everything below assumes Node, npm and
your process manager are already installed — they are.

---

## 0. BEFORE YOU PULL — back up the server's .env

**Do this first or the API will not start.**

`server/.env` used to be a *tracked* file. It has been untracked in this
change, which means **`git pull` will delete it on the server**.

```
cp ~/Europacknewweb/server/.env ~/env-backup-$(date +%F)
```

After pulling, put it back:

```
cp ~/env-backup-$(date +%F) ~/Europacknewweb/server/.env
```

---

## 1. Nothing new to install by hand

Four new packages were added, all ordinary npm dependencies that arrive with
`npm install`. No system packages, no apt, no unzip binary:

| package | where | why |
|---|---|---|
| `yauzl` | server | streaming zip extraction for the deck importer |
| `archiver` | server | zip download of a folder |
| `uuid` | server | ids |
| `qrcode` | client | the QR card |

---

## 2. Deploy

```
cd ~/Europacknewweb
git pull

cd server && npm install --omit=dev && npm run build
cd ../client && npm install --legacy-peer-deps && npm run build
```

`--legacy-peer-deps` on the client is required; without it the install fails.

Then restart both processes however you run them (pm2 restart, systemctl,
docker compose up -d).

---

## 3. Environment variables

Add to `server/.env` — only `PPT_ROOT` is strictly required:

```
# Where the decks actually live. Keep it OUTSIDE the git checkout, so a
# pull can never touch them.
PPT_ROOT=/var/europack/ppt-library

# Library ceiling. Must stay BELOW the server's free disk space — the cap
# exists to stop the library filling the disk.
PPT_MAX_BYTES=64424509440
```

Optional, with sensible defaults already in code:
`PPT_ZIP_MAX_BYTES` (20 GB unpacked per import), `PPT_MAX_STREAMS`,
`PPT_XACCEL` (set only if you front downloads with nginx X-Accel-Redirect).

---

## 4. The decks

They are ~14 GB and do not go through git. Two options:

**a. Import through the browser** — `/ppt` → **Import zip**. Zip each
top-level folder separately; a dropped connection then costs one folder
rather than all of it. Extraction is fast (1.9 GB unpacked in 3.2s in
testing); the upload is the slow part.

**b. rsync, faster for the initial load**

```
rsync -avz --progress ~/Downloads/PPT-Combined/ user@vps:/var/europack/ppt-library/
```

Make sure `PPT_ROOT` points at wherever they land.

---

## 5. Two things that are overdue

1. **`JWT_SECRET` has been rotated locally — now do the server.**

   A new 48-byte secret is already in your local `server/.env`. The VPS
   still has the old one, which is in four commits on GitHub, so until you
   copy it across anyone who can read the repo can still mint admin tokens
   for the live site.

   Read the new value from your own file:

   ```
   grep '^JWT_SECRET=' server/.env
   ```

   Put that line into the server's `server/.env`, replacing the old
   `JWT_SECRET=`, then restart the API. Every admin session is signed out —
   that is the point, and it is what makes the leaked one worthless.

   The previous `.env` is backed up beside it as `.env.backup-<timestamp>`,
   ignored by git, in case you need to compare.

2. **Renew the domain — it expires 18 December.**

---

## 6. Worth knowing

- `next build` has **not** been run during this session. Run it locally once
  before deploying, so a build error surfaces on your machine and not on the
  server.
- `server/uploads/` is still tracked by git and grows with every admin
  upload. Same treatment as `.env` eventually: untrack it and sync it
  separately. It needs care, because existing records reference those files.
