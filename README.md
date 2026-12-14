# SplitEasy: Week 2

A shared-expense splitter built with the MERN stack (React + Express + MongoDB).
Week 1 was the in-browser app; Week 2 adds the backend so expenses are saved.

## What is already done (Week 1)

- Add 2 to 6 people to a group
- Add expenses (description, amount, who paid) and delete them
- Total spent and the equal share per person
- Balance view: who is owed money and who owes money

## What is done in Week 2

- Express + MongoDB backend in `server/` with add, list, edit and delete routes for expenses
- The React app reads and writes expenses through the API, so they survive a refresh
- Edit an expense from the list (Edit button, then Save changes)
- The group (names) is remembered in the browser; expenses live in MongoDB

## Folder structure

```
client/   React (Vite) app
server/   Express + MongoDB API (see server/README.md)
```

## Run it locally

Start the server first (you need a MongoDB Atlas connection string, see `server/README.md`):

```bash
cd server
npm install
cp .env.example .env     # add your MONGO_URI
npm run dev
```

Then, in a second terminal, start the client:

```bash
cd client
npm install
npm run dev
```

In development, Vite forwards `/api` calls to `http://localhost:5000`, so no extra setup is needed.

Run the tests:

```bash
cd client && npm test    # calculation logic
cd server && npm test    # API routes
```

## Where the logic lives

- `client/src/utils.js`: pure calculation functions (totals, share, balances)
- `client/src/api.js`: all calls to the backend
- `client/src/App.jsx`: the React page and all state
- `client/src/App.css`: styling
- `server/models/Expense.js`, `server/routes/expenses.js`: the data model and the REST routes

## Deploy

1. **Server** (Render, Railway or similar): root directory `server`, build command `npm install`, start command `npm start`. Set `MONGO_URI` and, optionally, `CLIENT_ORIGIN` (your client URL). In MongoDB Atlas, allow the host's IP under Network Access.
2. **Client** (Vercel or Netlify): root directory `client`, build command `npm run build`, output folder `dist`. Set `VITE_API_URL` to the deployed server URL (no trailing slash).

Built for the CodGen Virtual Internship (codgen.in).
