# CampusCompass – College Discovery & Comparison Platform

CampusCompass is a production-ready, full-stack web application designed to help high school graduates search, compare, and bookmark top engineering and technology institutions in India. It includes a rule-based admissions predictor tool that queries college cutoffs based on entrance exam ranks.

## 🚀 Key Features

- **College Discovery**: Interactive search filter bar allowing users to find colleges by location, state, rating, course offerings, and annual fees.
- **Side-by-Side Comparison**: Multi-college grid showing 2–3 colleges side-by-side on placements (LPA package ranges), fees, rating, cutoffs, and courses.
- **Rank Predictor Tool**: Admissions predictor matching entrance exam type (JEE, EAMCET, BITSAT, VITEEE) and rank score against college cutoff cutoffs.
- **Authenticated Bookmarks**: Signup and login pages providing simple JWT session authentication. Logged-in users can save and unsave favorite colleges reactively.
- **Seamless Local Fallback**: Built-in mock data redundancy. If a database connection is not set up during local development, APIs automatically transition to static in-memory records, keeping the application 100% interactive.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **UI Libraries**: [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/), [Lucide React Icons](https://lucide.dev/)
- **Database Access**: [Prisma ORM 6.2](https://www.prisma.io/)
- **Database Engine**: PostgreSQL (Deployable on [Neon](https://neon.tech/))
- **Auth Engine**: Simple Custom JWT (Stored in HTTP-only Secure Cookie via `jsonwebtoken` and `bcryptjs` encryption)
- **Deployment Platform**: [Vercel](https://vercel.com/)

---

## 📁 Folder Structure

```
├── prisma/
│   ├── schema.prisma             # PostgreSQL Database Schema
│   └── seed.ts                   # 20 realistic Indian college dataset
├── public/                       # Assets & Favicons
├── src/
│   ├── app/                      # Next.js App Router Page Layouts
│   │   ├── api/                  # Backend Next.js Route Handlers (REST APIs)
│   │   │   ├── auth/             # Signup, login, logout & session checks
│   │   │   ├── colleges/         # Search, listings & single lookup queries
│   │   │   ├── compare/          # Compare list fetcher
│   │   │   ├── predictor/        # Cutoff evaluator logic
│   │   │   └── saved/            # User-saved collections handlers
│   │   ├── colleges/             # College explorer list & detail pages
│   │   ├── compare/              # Comparison matrix page
│   │   ├── predictor/            # Entrance exam rank lookup tool
│   │   ├── saved/                # Saved bookmark collection page
│   │   ├── login/ /signup/       # Identity gateway forms
│   │   ├── globals.css           # Global typography & layout classes
│   │   └── layout.tsx            # Global layout wrapper with Context
│   ├── components/               # Clean, reusable UI components
│   │   ├── Navbar.tsx            # Responsive sticky main navbar
│   │   ├── Footer.tsx            # Desktop foot links & support contacts
│   │   ├── CollegeCard.tsx       # Placement stats card
│   │   ├── CompareTable.tsx      # Multi-column compare list
│   │   ├── PredictorForm.tsx     # Exam / rank selector form
│   │   ├── SavedButton.tsx       # Auth-linked bookmark heart toggle
│   │   └── Loading/Empty/Error   # Status states pages
│   ├── context/
│   │   └── AuthContext.tsx       # Auth session and bookmarks state provider
│   └── lib/
│       ├── auth.ts               # JWT helpers & cookie context parsers
│       ├── db.ts                 # Prisma Client singleton
│       └── mockColleges.ts       # Fallback database copy for preview
├── package.json                  # Dependencies configuration
└── tsconfig.json                 # TypeScript compiler setup
```

---

## ⚙️ Setup & Installation

Follow these steps to set up the project locally:

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory and add the following keys:
```env
# PostgreSQL connection string (Local or Neon Cloud Database)
DATABASE_URL="postgresql://username:password@localhost:5432/campuscompass?schema=public"

# Secret key used to sign JWT cookies
JWT_SECRET="your_long_cryptographic_secret_key_goes_here"
```

### 3. Deploy Database Schema & Seed Data
Initialize tables in PostgreSQL and load the 20 preconfigured Indian colleges (IIT Hyderabad, NIT Warangal, JNTUH, Osmania, BITS Hyderabad, CBIT, VIT, SRM, PES, RV, etc.):
```bash
# Generate Prisma Client
npx prisma generate

# Create tables in PostgreSQL
npx prisma db push

# Seed database with the 20 colleges
npx prisma db seed
```

### 4. Run Locally
Start the development server on port 3000:
```bash
npm run dev
```
Open `http://localhost:3000` to view the platform.

---

## 🚀 Deployment Steps (Vercel + Neon)

### 1. Provision Database on Neon
1. Log in to [Neon Console](https://console.neon.tech/).
2. Create a new project and select PostgreSQL.
3. Copy the Connection String.

### 2. Deploy Code to Vercel
1. Install the Vercel CLI or link your repository in the Vercel Dashboard.
2. In Vercel's Project Settings, add the Environment Variables:
   - `DATABASE_URL` (Set to the Neon connection string).
   - `JWT_SECRET` (A secure random string).
3. Vercel will build and deploy the App Router code.

### 3. Run Production Migration on Deploy
To ensure database tables are created on Neon, run the following command in your repository locally (pointing to the Neon URL in `.env`), or add it as a build step:
```bash
npx prisma db push && npx prisma db seed
```

---

## 📐 Architecture & Technical Details

### 1. Admissions Predictor Logic
The predictor evaluates two criteria passed in the request body:
$$\text{Qualifies} \iff \text{college.examsAccepted} \ni \text{user.exam} \quad \land \quad \text{college.cutoffRank} \ge \text{user.rank}$$
Since cutoffs operate as a ceiling rank (meaning lower ranks/numbers represent higher selectivity and take precedence), a user with rank 1500 qualifies for a college with a cutoff rank of 2000, while a rank of 2500 fails to qualify. Qualified colleges are sorted by student rating desc, followed by placement rates desc.

### 2. High UX Database Redundancy Fallback
To solve database dependency issues in sandbox/offline settings, we implemented **in-memory mock-data handlers** in the API route controllers.
If the Prisma database query throws a network/access exception, the route handler intercepts it:
1. Logs a warnings console message.
2. Performs the filtering and sorting inside the Node runtime memory stack against `mockColleges`.
3. Returns status 200, flagging the source as `fallback` preview data.
4. For authentication and saved bookmarks, the server falls back to reading/writing list IDs from a `fallback_saved_colleges` session cookie.

---

## ⚖️ Tradeoffs & Future Scope

1. **Lightweight Auth**: Custom JWT in HTTP-only cookies was chosen over NextAuth to avoid complex configuration dependencies and external provider integrations, keeping the project modular and secure against cross-site scripting (XSS).
2. **Review Validation**: Review additions are currently processed in local client state for quick responsive display. In production, review submissions should write to the database with a user schema mapping to prevent review spamming.
3. **Admin Dashboard**: Future scope includes building an `/admin` route to allow registered colleges to update placement packages and intake details in real-time.
