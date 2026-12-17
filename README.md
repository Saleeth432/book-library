# Book Library Collection

A React app showcasing a collection of books using reusable components, built with Vite.

## Components
- BookCard: Reusable component to display individual book information

## Links
- **GitHub Repository:** [your-github-link]
- **Live Website:** [your-deployment-link]

## Run Locally
1. Clone the repository
2. Run `npm install`
3. Run `npm run dev`

## Tests

Run `npm test` for the component regression tests (use Node.js 24 LTS).
The repository previously had no test framework; Vitest uses the existing Vite
React setup, with Testing Library and jsdom for component interactions.

Coverage focuses on the app's user-input paths: title/author search normalization,
literal special-character queries, combined genre filtering and sorting, recovery
from empty results, and safe text rendering and expansion of book content.
The app has no payment, authentication, or persistent-storage code.
