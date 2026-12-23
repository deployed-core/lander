# Deployed

**Applied AI for the enterprise.**

Deployed is a forward-deployed AI transformation firm. We embed engineers and strategists directly inside enterprise operations, build custom AI and agentic systems around how your organisation already works, and hand them over.

We do not consult. We do not hand over decks. We ship working systems from inside your operation.

## What we do

We build production AI systems that drive operating leverage — more throughput, faster decisions, less coordination overhead, and new capabilities without proportional headcount. Every system is model-agnostic, regulator-ready, and designed for full client ownership from day one.

## How it works

| Phase | What happens |
|-------|-------------|
| **Embed** | Our team sits inside your operation. We baseline metrics, map workflows, and identify the highest-leverage problems. |
| **Build & Deploy** | We ship working systems against real workflows — iterated weekly until measurable ROI lands. |
| **Production** | Systems go live alongside your existing operations. Zero downtime during rollout. |
| **Handoff** | You own everything. Documentation, training, and the capability to run it without us. |

## Industries

- **Healthcare** — clinical operations, scheduling, compliance, revenue cycle
- **Banking** — lending, risk/compliance, customer service, payments
- **Utilities** — field operations, grid management, billing, emergency response

## By the numbers

- **3.4x** throughput per seat on same headcount
- **2.6x** operating leverage vs sector benchmark
- **1 week** assessment before any commitment
- **0** rewrites when the frontier model changes
- **100%** of decisions logged against a baseline

## Contact

[deployed.md](https://deployed.md) · info@deployed.md

## Healthcare landing page

Run `npm ci` and `npm run dev`. On the default port, [healthcare.localhost:3000](http://healthcare.localhost:3000/) opens the campaign and [healthcare.localhost:3000/#form](http://healthcare.localhost:3000/#form) opens the consultation form in the same page. If a browser doesn't resolve local subdomains, use [localhost:3000/healthcare/consultation](http://localhost:3000/healthcare/consultation) with the same optional fragment.

The host rewrite in `next.config.js` handles the root of `healthcare.deployed.md`. To launch, attach that hostname to the existing Vercel project and set the corresponding DNS record in Cloudflare using the target Vercel provides. The main site retains its homepage and `/healthcare` page.

### Lead capture in Google Sheets

The healthcare form posts to `/api/healthcare`. Only this endpoint contacts Google Apps Script. The site's regular contact form still uses Resend.

1. In the private spreadsheet, put the headers Submitted (UTC), Full name, Clinic / Organisation, Employees, Phone number, Email address and AI goals in `Leads!A1:G1`, in that order. The first submission fills `A2:G2`. Later submissions append below the last populated row.
2. Run `node scripts/prepare-healthcare.mjs SPREADSHEET_ID` from the project root with the ID from the sheet URL. This generates a random server token in `.env.local` if needed and writes a copy of the Apps Script with the sheet ID and token hash in `.healthcare/Code.gs`. Both files are ignored by Git.
3. In the private sheet, open **Extensions → Apps Script**, paste the prepared `.healthcare/Code.gs` into the editor and save. Keep the sheet restricted. Deploy the script as a [web app](https://developers.google.com/apps-script/guides/web) with **Execute as Me** and **Who has access Anyone**. This permits an unsigned-in server request. The script checks the token before accessing the sheet. Review the Google permissions and authorize the deployment.
4. Add `HEALTHCARE_SHEETS_URL=https://script.google.com/macros/s/DEPLOYMENT_ID/exec` to `.env.local` using the actual deployment URL and restart Next.js. For production, use the same server-only `HEALTHCARE_SHEETS_TOKEN` and `HEALTHCARE_SHEETS_URL` in the hosting environment.
5. Confirm a test submission creates one row. If either variable is missing or the script does not confirm the write, the endpoint returns HTTP 503 and the form retains the entries. To update the script, prepare it again with the same sheet ID and update the existing deployment to a new version.

Do not commit a token, expose it with a `NEXT_PUBLIC_` prefix or share it in chat. The Apps Script verifies the server but does not prevent automated submissions via the website.
