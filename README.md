# مباراتي — Mubarati

A paid revision platform for Moroccan public-service competitive exams (مباريات الوظيفة العمومية), organised by ministry (Economy & Finance, Interior, Justice) and, inside each ministry, by the filières its competitions accept.

Built on the **T3 stack**: Next.js 15 (App Router) · TypeScript · tRPC 11 · Prisma · Auth.js (NextAuth v5) · Tailwind CSS 4.

## Features

**Students**
- Ministries → filières → mock exams (MCQ) and revision summaries; the first exam and first summary of each filière are free.
- Two modes: *practice* (each answer corrected instantly with an explanation) and *timed* (countdown, graded /20 on submit, full correction).
- Answers are never sent to the browser before grading; grading happens on the server.
- Keyboard shortcuts (1–4 to answer, arrows to move), question navigator, progress saved across reloads.
- Personal dashboard: best score per exam, average, progress per filière, attempt history.
- Subscription by activation code (`MB-XXXX-XXXX`), stacking onto any active subscription.

**Admin panel (`/admin`)**
- Overview: students, active subscribers, revenue (this month / total), attempts, 14-day charts, most-taken exams, latest activations and sign-ups.
- Users: search, filters, details, attempts, grant/revoke subscriptions, promote to admin, ban.
- Activation codes: generate batches per plan with a note (for resellers), copy / CSV export, filter used/unused.
- Plans: price, duration, features, highlight, show/hide.
- Content: ministries, filières (each linked to a ministry, with icon), exams (question editor with reorder/duplicate and bulk text import), summaries; publish/unpublish; free/paid.
- Every admin API call re-checks the role in the database.

## Run locally

```bash
npm install
npm run db:push     # create the SQLite database
npm run db:seed     # admin account + plans + sample content
npm run dev         # http://localhost:3000
```

The first admin's email and password are `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env`. Change the password before going live.

> Windows: if the project sits in a very deep folder, Turbopack fails with "path length exceeds max length". `npm run dev` uses webpack to avoid this; `npm run dev:turbo` is available from a shorter path.

## Before production

- **Database**: switch `provider` in `prisma/schema.prisma` to `postgresql` (e.g. Neon, Supabase) and set `DATABASE_URL`.
- **Secrets**: generate a new `AUTH_SECRET` (`npx auth secret`).
- **Online payment**: today payment is offline (bank transfer / cash agencies) and unlocked with codes. To take card payments, add a gateway (CMI is the usual one in Morocco) whose webhook creates a `Subscription` the same way `billing.redeem` does.
- **Content**: the sample questions are written in the style of past exams; they are not official papers. Have a subject expert review them.
- **Email**: password reset and email verification are not implemented yet.

## Structure

```
prisma/              schema, seed script, seed content (content.ts maps ministries → filières; seed-data.json is the shared question bank)
src/server/api/      tRPC routers: student.ts (auth, exam, billing), admin.ts
src/server/access.ts subscription / admin checks
src/app/(site)/      public site: landing, ministries, filières (/tracks), exam runner, lessons, pricing, dashboard
src/app/(auth)/      login, register
src/app/admin/       admin panel
src/components/      UI kit (ui.tsx, modal.tsx), header/footer, plan cards
```

## Filières per ministry

The filières seeded for each ministry follow recent public notices (administrateurs, ingénieurs d'État, techniciens, greffe). They change from one notice to the next, so keep them up to date from the admin panel and always point candidates to the official notice on emploi-public.ma.

## Lessons (الدروس)

`/lessons` is the revision library: every lesson grouped by ministry and filière, with search and a ministry filter. Lesson text is plain text, one item per line:

- `# Section title` starts a section
- `! ...` is a highlighted "important for the exam" tip
- `Term: explanation` shows the term in bold
- any other line is a key point

The admin lesson editor has buttons for these and a live preview. Seeded lessons live in `prisma/lessons.ts`; `npm run db:seed` adds any that are missing without touching existing ones.

## Grades (الدرجات)

Content is organised as **ministry → grade → specialty → exams and lessons**. Grades (technicien 3e/2e/1er grade, ingénieur d'État, administrateur 3e/2e grade, greffe) are managed in Admin → الدرجات, and each specialty belongs to one ministry and one grade. Students can browse from either side: `/ministries/<slug>` (filter by grade) or `/grades/<slug>` (grouped by ministry); the landing page path finder links straight to a specialty in three taps.

Every specialty includes the general test (culture générale and administrative organisation), mirroring the structure of real written exams. Exam questions are original, written on the topics of past papers (Merise/SQL, OSI/TCP-IP, building site, structures...), not copies of official papers.
