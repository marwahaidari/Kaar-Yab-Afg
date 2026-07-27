# KaarYab Afghanistan

KaarYab Afghanistan is a modern opportunity-finder platform that helps Afghan youth discover jobs, internships, scholarships, remote work, online courses, training programs, and volunteer opportunities in one place.

 Demo notice: The opportunities included in this repository are sample data for an educational capstone project. Real opportunities must be verified before applying.

# Problem It Solves

Opportunity information is often scattered across websites, social media pages, and messaging groups. KaarYab provides a single responsive interface where users can browse, search, filter, save, add, edit, and delete opportunities.

 # Features
 Responsive home page with featured opportunities and category links
Opportunity listing with title search and category, location, work-type, and deadline filters
 Dynamic opportunity detail pages
 Save and unsave opportunities using LocalStorage and Context API
  Full CRUD system: create, read, update, and delete
   Confirmation modal before deletion
React Hook Form and Zod validation
 Dashboard statistics, recent submissions, and category chart
 English and Dari interfaces with RTL support
 Light and dark modes saved in LocalStorage
 Contact form validation and browser-based demo submission storage
 Empty, loading, not-found, expired, and expiring-soon states
  Page metadata and accessible form/modal controls

# Technologies Used

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- React Hook Form
- Zod
- Context API
- LocalStorage
- ESLint

# Run Locally

bash
npm install
npm run dev


Open `http://localhost:3000`.

Quality checks:

```bash
npm run lint
npm run build
```

## Main Routes

  `/` — Home
 `/opportunities` — Browse, search, and filter
 `/opportunities/[id]` — Opportunity details
   `/add-opportunity` — Add opportunity
`/edit-opportunity/[id]` — Edit opportunity
 `/saved` — Saved opportunities
  `/dashboard` — Statistics and recent submissions `/about` — Project purpose
 `/contact` — Contact form

My Screenshots:

C:\kaaryab-afg-project\kaaryab-afghanistan\public\photo_2026-07-27_18-48-53.jpg
C:\kaaryab-afg-project\kaaryab-afghanistan\public\photo_2026-07-27_18-49-24.jpg
C:\kaaryab-afg-project\kaaryab-afghanistan\public\photo_2026-07-27_18-49-32.jpg
C:\kaaryab-afg-project\kaaryab-afghanistan\public\photo_2026-07-27_18-50-14.jpg
C:\kaaryab-afg-project\kaaryab-afghanistan\public\photo_2026-07-27_18-49-52.jpg
C:\kaaryab-afg-project\kaaryab-afghanistan\public\photo_2026-07-27_18-50-04.jpg
C:\kaaryab-afg-project\kaaryab-afghanistan\public\photo_2026-07-27_18-55-39.jpg
C:\kaaryab-afg-project\kaaryab-afghanistan\public\photo_2026-07-27_18-55-33.jpg
C:\kaaryab-afg-project\kaaryab-afghanistan\public\photo_2026-07-27_18-55-26.jpg


# Live Demo Link

Add the deployed Vercel URL here.

 GitHub Link:

https://github.com/marwahaidari/Kaar-Yab-Afg
## Future Improvements

 Authentication and organization accounts
   Admin approval workflow
Real database and API
 Verified opportunity sources
  Email delivery for contact messages
 Pashto translation
Deadline notifications
CV builder
