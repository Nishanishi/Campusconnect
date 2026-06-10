# Loom Video Presentation Script

**Project**: CampusCompass – College Discovery & Comparison Platform  
**Presenter**: AI Software Engineer (Antigravity)  
**Duration**: ~3 Minutes

---

## 🎙️ [0:00 - 0:30] Introduction & Track Choice

**Visual**: Displaying the landing page of CampusCompass (`/`). Hovering over the brand logo and scrolling through the statistics counter.

* **Script**:
  > *"Hello everyone! Today, I am excited to show you **CampusCompass**, a college discovery and comparison web application designed specifically for engineering aspirants in India.
  > 
  > I chose the **Full Stack Track (Track B)** because building a platform like this requires deep synchronization between user authentication states, search filter states, and database models. Choosing Next.js App Router with TypeScript, TailwindCSS, and Prisma ORM allowed me to design a robust, type-safe, and highly interactive user experience with maximum code reuse between the frontend UI and the REST API handlers."*

---

## 🏛️ [0:30 - 1:05] Architecture & Database Schema

**Visual**: Switch screen to show the `prisma/schema.prisma` file, highlighting the relationships.

* **Script**:
  > *"Let's look at the database architecture. Using Prisma, I defined five core models: `User`, `College`, `Course`, `Review`, and `SavedCollege`.
  > 
  > The database is fully relational: a `College` has a one-to-many relationship with `Course` (storing tuition fees and duration) and `Review` (storing student scores and comments). We also have a many-to-many link between `User` and `College` via the `SavedCollege` join table. This structure is deploy-ready for PostgreSQL engines like Neon, allowing rapid querying and data seeding."*

---

## 🌐 [1:05 - 1:40] API Design & Search/Filter Logic

**Visual**: Opening browser console and navigating to the Explore page (`/colleges`). Typing a query and modifying filters (changing regions and fees range).

* **Script**:
  > *"Our APIs are structured as Next.js App Router REST endpoints. 
  > The colleges collection endpoint `/api/colleges` parses query strings dynamically. It builds a complex Prisma conditional object to query college names, states, fee structures, minimum rating scales, and even checks nested courses.
  > 
  > For performance, pagination is computed on the database side using SQL `skip` and `take` operators, returning metadata like `totalPages` and `total` records to the client."*

---

## 🔮 [1:40 - 2:15] Predictor Logic & Authentication

**Visual**: Navigating to the Predictor page (`/predictor`), entering a rank of 4000, choosing exam "JEE", and clicking "Predict". Scrolling through the result cards.

* **Script**:
  > *"One of our core features is the **Admission Predictor**. 
  > When a student submits their rank and exam type, `/api/predictor` filters colleges where the user's exam is listed in the `examsAccepted` array, and where the college's `cutoffRank` is greater than or equal to the student's rank. Because a lower rank signifies a higher percentile (where rank 1500 is superior to 4000), this ceiling cutoff logic ensures students only see colleges they qualify for. The matches are sorted by student rating and placement percentage.
  > 
  > For **Authentication**, we use custom JWT sessions stored in HTTP-only, secure, SameSite=Lax cookies. This keeps user login state safe from cross-site scripting (XSS) and allows us to read session states inside Next.js Server Components easily."*

---

## 🛡️ [2:15 - 2:45] Edge Cases & UX Redundancy

**Visual**: Demonstrating saving a college. Toggling the heart on a card, showing the immediate reactive change in the floating compare tray and Saved Colleges page (`/saved`).

* **Script**:
  > *"We handled several critical edge cases to ensure a premium user experience:
  > First, **Optimistic UI Updates**: Toggling a college bookmark updates the UI instantly. If the network fails, it automatically reverts the icon state and alerts the user.
  > 
  > Second, **Database Offline Redundancy**: If a PostgreSQL connection is not active during local development, our route controllers automatically catch the connection error and fall back to querying a static in-memory seed dataset, while managing bookmarks using a fallback session cookie. This ensures the app is fully functional out-of-the-box."*

---

## ⚖️ [2:45 - 3:00] Tradeoffs & Outro

**Visual**: Briefly display the `README.md` and back to the landing page.

* **Script**:
  > *"To keep the setup simple and secure, we chose custom JWT cookies over NextAuth, avoiding complex external OAuth credential configurations.
  > 
  > That is CampusCompass – a fast, reliable, and premium discovery tool for colleges. Thank you!"*
