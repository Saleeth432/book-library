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

Use Node.js 20 or newer. After `npm install`, run `npx playwright install chromium`
once, then `npm test`. The browser tests start the Vite server automatically and
check that expanding a book stays associated with that book when sorting,
searching, or filtering the collection.

To use an existing Chromium installation, set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable path.
