# LessonManagement Frontend

Angular admin UI for the [LessonManagement CRM API](https://github.com/tarikonal/LessonManagement) — enrollments, parents, installments, and receivables for course providers (language schools and similar).

Built with **Angular 18** + **PrimeNG** (Avalon theme).

---

## Local development

1. Run the API locally (`http://localhost:5148`).
2. In this repo:

```bash
npm install
npm start
```

App: `http://localhost:4200` · API base: `http://localhost:5148/api/` (`environment.development.ts`).

---

## Production deploy (GitHub Actions → FTP)

Workflow: `.github/workflows/deploy.yml`  
On push to `main`/`master` (or manual **Run workflow**): injects API URL → `ng build` → FTP upload.

### Secrets to add

Repo → **Settings → Secrets and variables → Actions**:

| Secret | Example |
|--------|---------|
| `BACKEND_API_URL` | `https://api.seninalanadin.com/api/` |
| `FTP_SERVER` | `ftp.seninalanadin.com` |
| `FTP_USERNAME` | Plesk FTP user |
| `FTP_PASSWORD` | FTP password |
| `FTP_SERVER_DIR` | `/httpdocs/` (or the frontend site folder) |

`BACKEND_API_URL` must be the **live API** root including `/api/` (trailing slash preferred). Do not commit live URLs into `environment.prod.ts`.

---

## Backend alignment

Frontend services map 1:1 to the CRM API controllers (`Enrollments`, `Parents`, `Payments`, `Installments`, `CrmDashboard`, …). No Postgres-specific logic in the UI — SQL Server lives entirely on the API side.

---

## TODO

- [ ] Wire UI flows to real virtual POS once the API POS integration is done
- [ ] Harden parent-portal UX for production
