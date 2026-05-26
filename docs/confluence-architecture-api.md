# MailCraft — Architecture & API

| Field | Value |
| --- | --- |
| **Purpose** | Technical reference for the MailCraft repository (FastAPI + Vite/React + SQLite). |
| **Last updated** | 2026-05-26 |

---

## 1. Overview

MailCraft is a **local email template editor**: block-based templates (text, images, buttons, dividers, spacers, columns), persisted in **SQLite**, with HTML rendering for email and optional **send/event tracking** plus a **metrics dashboard**.

**Baseline stack**

| Layer | Technology |
| --- | --- |
| Backend | Python **FastAPI** (`app.main:app`), SQLite |
| Frontend | **Vite** + **React** + TypeScript |
| Data | Single SQLite file (`email_templates.db` by default); no external databases |

Cross-cutting conventions live in repo `AGENTS.md` (ports, pytest, ESLint, build).

---

## 2. Repository layout

| Path | Role |
| --- | --- |
| `backend/` | FastAPI application and SQLite schema/seed |
| `frontend/` | SPA; dev server proxies `/api` to the backend |

---

## 3. Run locally

Use **two terminals** (backend + frontend).

| Service | Port | Command (from repo docs) |
| --- | --- | --- |
| Backend | **8002** | `cd backend && source .venv/bin/activate && uvicorn app.main:app --reload --host 127.0.0.1 --port 8002` |
| Frontend | **5174** | `cd frontend && npm install && npm run dev` |

* Health check: `GET /api/health` → `{"status":"ok"}`
* App URL: `http://localhost:5174`
* If the UI cannot reach the API, confirm the backend is on **8002** and that `frontend/vite.config.ts` proxies `/api` to `http://localhost:8002`.

**Database path:** `backend/email_templates.db` unless overridden by env `EMAIL_TEMPLATES_DB`.

**First-time backend setup:** from `backend/`, create the venv, then `pip install -e .` (or `pip install -e '.[dev]'` before `pytest`) — see `README.md` for the full sequence.

**Python version:** `README.md` documents **Python 3.10+** for local use; the repo pins **3.12** in `mise.toml` when using mise.

---

## 4. REST API (current implementation)

Interactive OpenAPI / Swagger: `http://127.0.0.1:8002/docs` while the backend is running.

App factory registers routers from `app.routers` (see `backend/app/routers/__init__.py`). Base URL for JSON APIs (via Vite proxy): `/api/...`.

The OpenAPI document **title** in code is still **"Email Templates API"** (`backend/app/app_factory.py`) until Content (MAIL-11) ships and the app is renamed per PRD.

### 4.1 Templates & health

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/templates` | List templates |
| `POST` | `/api/templates` | Create template |
| `GET` | `/api/templates/{id}` | Get template |
| `PUT` | `/api/templates/{id}` | Update template |
| `DELETE` | `/api/templates/{id}` | Delete template |
| `GET` | `/api/templates/{id}/html` | Render template as HTML (`HTMLResponse`) |

Templates store block JSON in SQLite (`content` column) plus metadata including `preview_text`.

### 4.2 Email events, tracking & dashboard

SQLite tables (see `backend/app/database.py`): `templates`, `email_messages`, `email_events`.

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/events/message` | Ingest provider-style message events (`accepted`, `sent`, `delivered`, `failed`, `opened`, `clicked`, …); creates/updates `email_messages` and `email_events` |
| `GET` | `/api/track/open/{message_id}` | Returns a **1×1 tracking GIF** and records an `opened` event when `message_id` exists |
| `GET` | `/api/dashboard/overview` | Dashboard KPIs + recent failures; query `days` (1–366, default 7) |
| `GET` | `/api/dashboard/trends` | Daily series for sends/failures/opens; query `days` (1–90) |
| `GET` | `/api/dashboard/top-templates` | Top templates by send volume; queries `days`, `limit` (1–50) |

---

## 5. Frontend (user-visible behavior)

### 5.1 Routes (`frontend/src/App.tsx`)

| Path | Screen |
| --- | --- |
| `/` | Email metrics **Home** (dashboard: `/api/dashboard/overview`, `/trends`, `/top-templates`) |
| `/templates` | Template list |
| `/templates/:id` | Block **template editor** (full-width layout; sidebar still visible) |
| `/account` | **Account** placeholder page (empty layout shell; `data-testid="account-page"` for tests) |

**Sidebar:** **Home**, **Templates**, and **Content** appear in the main nav. **Account** is a separate **footer** link (same sidebar) to `/account`. **Content** has `path: null` and is a **non-clickable placeholder** until MAIL-11 ships (no `/content` route in the app today).

**Integration-style tests:** `frontend/src/App.test.tsx` stubs dashboard/template-list `fetch` responses and asserts sidebar navigation (including **Account**), home dashboard test ids (empty banner, KPIs, charts, failures table, error state), and the **Templates** route.

**UI styling:** Recent work refreshed global and feature CSS (sidebar chrome, editor toolbar/panels, template list cards, home dashboard) for layout and density; **routes and API usage are unchanged**.

### 5.2 Template editor

Block editor with drag-and-drop (`TemplateEditor`). The toolbar includes a **Back** control (icon-only) that navigates to `/` (metrics **Home**), a **Saved** / **Saving…** status next to explicit **Save**, and **Export HTML**.

**Export HTML** saves the template, fetches rendered markup via `GET /api/templates/{id}/html`, then opens `HtmlPreviewModal` with the title **HTML Export**. The modal shows the rendered HTML source and **Copy HTML** — this is the in-app preview of the email HTML. There is no separate toolbar button labeled "Preview"; **Export HTML** is the supported entry point for that modal. (`HtmlPreviewModal` accepts an optional `title` prop if a caller needs a different heading.)

**Automated coverage:** `frontend/src/pages/TemplateEditor/TemplateEditor.test.tsx` clicks **Export HTML** and expects the **HTML Export** heading after the save + HTML fetch completes.

If the editor fails to load, the error view shows a **Back to Templates** button; it calls `navigate('/')`, so it returns to metrics **Home**, not to `/templates` — the label is misleading relative to behavior.

### 5.3 Vite proxy

`/api` → backend — keep backend port and `frontend/vite.config.ts` proxy target in sync.

---

## 6. Planned / specified work (not yet in app)

**Content CRM (people, companies, affiliations)** — Jira **MAIL-11**:

* Product: [PRD: MailCraft Content — lightweight CRM](https://fe-anysphere-demo.atlassian.net/wiki/spaces/MailCraft/pages/95158274)
* Technical: [Tech Spec: MAIL-11 — Content CRM](https://fe-anysphere-demo.atlassian.net/wiki/spaces/MailCraft/pages/95780886)

Planned API namespace `/api/content/...`; implementation is **not** present in the codebase as of **2026-05-26**. When Content ships, expect `/content` routes and a live **Content** sidebar target per the tech spec.

---

## 7. Verification commands (from `AGENTS.md`)

| Check | Directory | Command |
| --- | --- | --- |
| Backend tests | `backend/` | `source .venv/bin/activate && pytest` |
| Frontend lint | `frontend/` | `npx eslint .` |
| Frontend tests | `frontend/` | `npm run test` |
| Frontend build | `frontend/` | `npm run build` |

---

## 8. Related Confluence

| Document | Link |
| --- | --- |
| MailCraft space home | [MailCraft overview](https://fe-anysphere-demo.atlassian.net/wiki/spaces/MailCraft) |
| PRD — Content CRM | [PRD: MailCraft Content](https://fe-anysphere-demo.atlassian.net/wiki/spaces/MailCraft/pages/95158274) |
| Tech spec — MAIL-11 | [Tech Spec: MAIL-11](https://fe-anysphere-demo.atlassian.net/wiki/spaces/MailCraft/pages/95780886) |

---

_Document maintained to reflect the MailCraft monorepo; align with_ `README.md` and `AGENTS.md` when in doubt.