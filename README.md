# Quick Gen — AI Learning Platform

> **GitHub description:** A bilingual Arabic/English AI learning platform built with Next.js, React, Express, and SQLite.
>
> **وصف GitHub:** منصة تعليمية ثنائية اللغة لتعلّم الذكاء الاصطناعي، مبنية باستخدام Next.js وReact وExpress وSQLite.

Quick Gen is a bilingual learning platform focused on practical AI skills. This repository is the Next.js modernization of the original QuickGen website, which started as a static HTML, CSS, and JavaScript project. It preserves the original project's identity while adding a React frontend and a separate API.

## Features

- Arabic is served at `/` and English at `/en`; the language switcher keeps users on the equivalent page.
- Localized learning paths, courses, lessons, prompt generator, contact form, and certificate verification.
- Student accounts, course enrollment and progress tracking.
- Admin dashboard for managing users, paths, courses, lessons, messages, and certificates.
- Arabic and English content fields in the admin area, with Arabic fallback when a translation is missing.
- API messages and content localized according to the `Accept-Language` request header.
- Responsive layout for mobile and desktop.

## Tech stack

- **Frontend:** Next.js 16, React 19, TypeScript, Bootstrap, and Swiper.
- **API:** Node.js, Express 5, and SQLite using Node's built-in `node:sqlite`.
- **Authentication:** JWT and hashed passwords.

## Requirements

- Node.js 22.13 or newer
- npm

## Run locally

Run the API in a terminal:

```bash
cd server
npm ci
cp .env.example .env
npm run dev
```

In Windows PowerShell, replace the copy command with:

```powershell
Copy-Item .env.example .env
```

Run the frontend from the project root in a second terminal:

```bash
npm ci
cp .env.example .env.local
npm run dev
```

In Windows PowerShell, use `Copy-Item .env.example .env.local` to create the frontend environment file. Then open [http://localhost:3000](http://localhost:3000).

### Environment variables

The frontend uses the root `.env.example`:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the API, for example `http://localhost:4000`. |

The API uses `server/.env.example`:

| Variable | Description |
| --- | --- |
| `PORT` | API port; defaults to `4000`. |
| `JWT_SECRET` | Secret used to sign tokens; use a unique value at least 16 characters long. |
| `ADMIN_EMAIL` | Email for the initial admin account. |
| `ADMIN_PASSWORD` | Password for the initial admin account. |
| `CORS_ORIGIN` | Frontend origin allowed to call the API, for example `http://localhost:3000`. |
| `DB_FILE` | Optional SQLite database file path. Defaults to `quickgen.db` in the API working directory. |

The API creates the initial admin account if both admin variables are set and the account does not already exist. Replace all example credentials before using or deploying the app; never commit `.env` files or real credentials.

## Checks

Run from the project root:

```bash
npm run typecheck
npm run build
```

GitHub Actions runs the production build on pushes and pull requests.

## Deployment

- Deploy the Next.js frontend to Vercel or another Next.js host. Set `NEXT_PUBLIC_API_URL` to the deployed API base URL.
- Deploy `server` as a separate Node.js service. Set `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `CORS_ORIGIN`; set `CORS_ORIGIN` to the deployed frontend origin.
- The API stores its SQLite database in `DB_FILE` (or `server/quickgen.db` by default) and uploaded files under `server/uploads`. Use persistent storage for both when hosting the API; ephemeral filesystems can lose database data and uploads on restart or redeployment.

---

# Quick Gen — منصة تعليم الذكاء الاصطناعي

> **وصف GitHub:** منصة تعليمية ثنائية اللغة لتعلّم الذكاء الاصطناعي، مبنية باستخدام Next.js وReact وExpress وSQLite.

Quick Gen منصة تعليمية تركّز على المهارات العملية في الذكاء الاصطناعي. هذا المستودع هو تطوير حديث لموقع QuickGen الأصلي، الذي بدأ كمشروع ثابت باستخدام HTML وCSS وJavaScript. يحافظ المشروع على هوية النسخة الأصلية مع إضافة واجهة React وواجهة API مستقلة.

## المميزات

- العربية على `/` والإنجليزية على `/en`، مع الحفاظ على الصفحة المقابلة عند تغيير اللغة.
- مسارات تعليمية وكورسات ودروس ومولّد برومبت ونموذج تواصل والتحقق من الشهادات.
- حسابات للطلاب، والاشتراك في الكورسات، ومتابعة التقدم.
- لوحة إدارة للمستخدمين والمسارات والكورسات والدروس والرسائل والشهادات.
- حقول عربية وإنجليزية للمحتوى في لوحة الإدارة، مع استخدام النص العربي عند غياب الترجمة الإنجليزية.
- رسائل ومحتوى الـ API يتحددان حسب ترويسة `Accept-Language`.
- تصميم متجاوب مع الموبايل وسطح المكتب.

## التقنيات

- **الواجهة:** Next.js 16 وReact 19 وTypeScript وBootstrap وSwiper.
- **الـ API:** Node.js وExpress 5 وSQLite باستخدام `node:sqlite` المدمج في Node.js.
- **المصادقة:** JWT وتخزين كلمات المرور بصيغة مجزأة.

## المتطلبات

- Node.js بإصدار 22.13 أو أحدث
- npm

## التشغيل المحلي

شغّل الـ API في نافذة طرفية:

```bash
cd server
npm ci
cp .env.example .env
npm run dev
```

في Windows PowerShell استخدم `Copy-Item .env.example .env` بدل أمر `cp`.

وفي نافذة طرفية ثانية، شغّل الواجهة من جذر المشروع:

```bash
npm ci
cp .env.example .env.local
npm run dev
```

في Windows PowerShell استخدم `Copy-Item .env.example .env.local` لإنشاء ملف إعدادات الواجهة، ثم افتح [http://localhost:3000](http://localhost:3000).

### متغيرات البيئة

ملف `.env.example` في جذر المشروع خاص بالواجهة:

| المتغير | الوصف |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | عنوان الـ API الأساسي، مثل `http://localhost:4000`. |

ملف `server/.env.example` خاص بالـ API:

| المتغير | الوصف |
| --- | --- |
| `PORT` | منفذ الـ API؛ الافتراضي `4000`. |
| `JWT_SECRET` | مفتاح توقيع الرموز؛ استخدم قيمة فريدة بطول 16 حرفًا على الأقل. |
| `ADMIN_EMAIL` | بريد حساب المدير الأولي. |
| `ADMIN_PASSWORD` | كلمة مرور حساب المدير الأولي. |
| `CORS_ORIGIN` | عنوان الواجهة المسموح لها بالاتصال بالـ API، مثل `http://localhost:3000`. |
| `DB_FILE` | مسار اختياري لملف SQLite؛ افتراضيًا `quickgen.db` داخل مجلد تشغيل الـ API. |

ينشئ الـ API حساب المدير الأولي إذا تم ضبط متغيري المدير ولم يكن الحساب موجودًا مسبقًا. غيّر بيانات المثال قبل تشغيل المشروع أو نشره، ولا ترفع ملفات `.env` أو بيانات اعتماد حقيقية إلى GitHub.

## الفحوصات

شغّل الأوامر التالية من جذر المشروع:

```bash
npm run typecheck
npm run build
```

يفحص GitHub Actions بناء الإنتاج عند كل push وpull request.

## النشر

- انشر واجهة Next.js على Vercel أو استضافة أخرى تدعم Next.js، واضبط `NEXT_PUBLIC_API_URL` على عنوان الـ API المنشور.
- انشر مجلد `server` كخدمة Node.js مستقلة، واضبط `JWT_SECRET` و`ADMIN_EMAIL` و`ADMIN_PASSWORD` و`CORS_ORIGIN`. يجب أن يطابق `CORS_ORIGIN` عنوان الواجهة المنشورة.
- يخزّن الـ API قاعدة SQLite في المسار المحدد بـ `DB_FILE` (أو `server/quickgen.db` افتراضيًا)، والملفات المرفوعة في `server/uploads`. استخدم تخزينًا دائمًا لكليهما عند الاستضافة؛ أنظمة الملفات المؤقتة قد تفقد البيانات والملفات عند إعادة التشغيل أو النشر.

## Deploy on Vercel (frontend + API)

Two Vercel projects from this repo: the frontend (root directory = repo root,
set `NEXT_PUBLIC_API_URL` to the API URL) and the API (root directory =
`server/`, `server/vercel.json` is included). Set these environment variables
on the **API project** (Settings > Environment Variables), then redeploy:

| Variable | Value |
| --- | --- |
| `JWT_SECRET` | Long random string (16+ chars) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | First admin login (seeded on first start) |
| `CORS_ORIGIN` | The frontend URL, e.g. `https://your-frontend.vercel.app` |
| `DATABASE_URL` | Neon pooled connection string (Neon dashboard > Connect). Tables are created automatically on first request. |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | From Cloudinary dashboard > API Keys. Uploads go to Cloudinary when set. |
| `SMTP_USER` / `SMTP_PASS` | Gmail address + Gmail **App Password** (Google Account > Security > 2-Step Verification > App passwords). Contact messages are emailed when set. |
| `CONTACT_TO_EMAIL` | Inbox that receives contact messages (defaults to `ADMIN_EMAIL`) |
| `SMTP_HOST` / `SMTP_PORT` | Optional, defaults `smtp.gmail.com` / `465` |
| `CLOUDINARY_FOLDER` | Optional, defaults `quickgen` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth sign-in (see below) |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | GitHub OAuth sign-in (see below) |
| `OAUTH_REDIRECT_BASE` | Public API URL, e.g. `https://quick-gen.vercel.app` |
| `FRONTEND_URL` | Public frontend URL users return to after OAuth (defaults to `CORS_ORIGIN`) |

Without `DATABASE_URL` / `CLOUDINARY_*` / `SMTP_*` the API falls back to
local SQLite, disk uploads in `server/uploads/`, and storing contact
messages only — that is the local-dev mode.

## Google / GitHub sign-in and password reset

Password reset ("Forgot password?" on the sign-in page) emails a 6-digit OTP
(valid 10 minutes, 60-second resend cooldown) through the Gmail SMTP settings
above. Without SMTP the code is only logged on the server (local dev).

To enable the Google/GitHub buttons, create an OAuth app per provider and set
its keys on the API project. If a provider's keys are missing, its button
shows a clear "not enabled yet" message instead of breaking.

**Google** (https://console.cloud.google.com/apis/credentials):
1. Create an OAuth client ID of type **Web application**.
2. Authorized redirect URI: `https://quick-gen.vercel.app/api/auth/google/callback`
   (locally: `http://localhost:4000/api/auth/google/callback`).
3. Copy the client ID/secret to `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`.

**GitHub** (https://github.com/settings/developers > New OAuth App):
1. Homepage URL: `https://quick-gen-gray.vercel.app`
2. Authorization callback URL: `https://quick-gen.vercel.app/api/auth/github/callback`
   (locally: `http://localhost:4000/api/auth/github/callback`).
3. Copy the client ID and a generated client secret to
   `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`.

Also set `OAUTH_REDIRECT_BASE=https://quick-gen.vercel.app` and
`FRONTEND_URL=https://quick-gen-gray.vercel.app` on the API project, then
redeploy. First OAuth sign-in creates the account (or links it to an existing
account with the same email) and returns to the frontend signed in.

## API docs & styles

- `GET /` returns API status JSON, `GET /health` is a health check, and Swagger UI is at `/docs` on the API service.
- Frontend styles are SCSS (`app/globals.scss`, `app/ltr.scss`, `app/toast.scss`, `src/components/Navbar.scss`) compiled by Next.js via the `sass` package.
