# Merwa Sadik — Portfolio

Professional portfolio website for Merwa Sadik, Frontend Developer & UI/UX Designer.

Built with **Next.js**, **TypeScript**, and **Tailwind CSS**. Mobile-first design with a minimal 3-color palette.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command       | Description              |
| ------------- | ------------------------ |
| `npm run dev` | Start development server |
| `npm run build` | Production build       |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint              |

## Deploy to Vercel

### Option 1 — Vercel Dashboard (Recommended)

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New Project** and import your repository.
4. Vercel auto-detects Next.js — click **Deploy**.
5. Your site will be live at `https://your-project.vercel.app`.

### Option 2 — GitHub Actions (CI/CD)

The repository includes two workflows:

- **CI** (`ci.yml`) — Runs lint and build on every push and pull request.
- **Deploy** (`deploy.yml`) — Deploys to Vercel on push to `main`.

For automated deployment, add these secrets in GitHub (**Settings → Secrets → Actions**):

| Secret               | How to get it                                      |
| -------------------- | -------------------------------------------------- |
| `VERCEL_TOKEN`       | [vercel.com/account/tokens](https://vercel.com/account/tokens) |
| `VERCEL_ORG_ID`      | Run `vercel link`, then check `.vercel/project.json` |
| `VERCEL_PROJECT_ID`  | Same as above                                      |

## Color Palette

| Color   | Hex       | Usage                    |
| ------- | --------- | ------------------------ |
| Navy    | `#0F172A` | Text, headings           |
| Surface | `#F8FAFC` | Background               |
| Accent  | `#0D9488` | Links, buttons, highlights |
