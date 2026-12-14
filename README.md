# MERN Bookstore — CRUD Learning Project

A book catalog built around the MERN learning project in [Book-Store-Project](Book-Store-Project/). The backend uses Express and Mongoose; the React frontend supports listing, viewing, creating, updating and deleting book records.

## Architecture

```mermaid
flowchart LR
  Browser[React + Vite] --> API[Express /books]
  API --> DB[(MongoDB)]
```

## Run locally

Requires Node.js and a MongoDB instance you control.

1. Open `Book-Store-Project/backend` and run `npm ci` (or `npm install` if no lockfile is available).
2. Set the environment variables in the shell; see `backend/.env.example` for their names. For PowerShell:
   ```powershell
   $env:MONGO_URI = "mongodb://127.0.0.1:27017/bookstore"
   $env:PORT = "5555"
   $env:CLIENT_ORIGIN = "http://localhost:5173"
   npm start
   ```
3. In a second terminal, open `Book-Store-Project/frontend`, install its dependencies and run `npm run dev`. Use the frontend URL printed by Vite.

## Maintenance and safety

The December 2026 revision removes a hard-coded connection string from the current backend configuration, restricts CORS to the configured frontend origin, and returns a conventional health response. If a database credential was ever published, revoke or rotate it; removing the current line does not remove it from Git history. Do not expose this unauthenticated CRUD demo to the public internet.

## Attribution and verification

This is a tutorial-based learning project. The original lesson README and source attribution are retained under Book-Store-Project. The supplied reference archive identifies the freeCodeCamp MERN Book Store tutorial and upstream author MamadTaheri68; the existing package also credits Ammar-Sameer. No independent authorship of upstream code, production deployment or runtime test pass is claimed. The current maintenance changes still require a full database and browser integration test.
