# INSPO MVP

A first, front-end-only prototype of INSPO built with React and Vite.

## What works in this prototype
- Responsive premium-style landing page
- Upload and preview a local inspiration photo
- Filter illustrative salon data by price, style and technique
- Results cards with illustrative match scores and ratings
- Salon profile, portfolio gallery, service prices and sample reviews
- Save/unsave salon cards during the current session

## Important demo limitations
The salons, ratings, reviews, similarity scores and portfolio images are sample/demo content. The matching is NOT AI-powered yet. The booking buttons are placeholders. The uploaded photo is previewed locally in your browser and is not sent to a server.

## Run locally

1. Install Node.js (LTS): https://nodejs.org/
2. Open this folder in Visual Studio Code.
3. Open Terminal > New Terminal.
4. Run:

   npm install
   npm run dev

5. Open the local URL shown in the terminal (usually http://localhost:5173).

To create a production build:

   npm run build

The output will be in the `dist` folder.

## Next development milestones
1. Replace demo salons with real, permission-based salon data.
2. Connect Supabase for salons, profiles, services and reviews.
3. Add real booking links.
4. Add image similarity search after validating the customer need.
5. Add salon accounts and a protected dashboard.
