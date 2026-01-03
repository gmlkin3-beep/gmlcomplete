# supermarket-online

Simple supermarket web app (monorepo)

Project structure

supermarket-online/
├── backend/ (Already created - your current project)
├── frontend/
│   ├── css/
│   │   ├── style.css
│   │   ├── animations.css
│   │   ├── dashboard.css
│   │   └── themes.css
│   ├── js/
│   │   ├── main.js
│   │   ├── cart.js
│   │   ├── mpesa.js
│   │   ├── auth.js
│   │   ├── dashboard.js
│   │   └── charts.js
│   ├── images/ (for product images)
│   └── html/
│       ├── index.html
│       ├── login.html
│       ├── register.html
│       ├── products.html
│       ├── cart.html
│       ├── checkout.html
│       ├── dashboard.html
│       └── profile.html
└── README.md

Quickstart (backend)

1. Open terminal in `backend/`:

```powershell
cd "C:\Users\USER\OneDrive\Desktop\real.projects\REAL.PROJECT\backend"
```

2. Install dependencies:

```powershell
npm install
```

3. Create a `.env` (or edit existing) with these variables:

```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=NewRootPass123!
DB_NAME=supermarket_db
JWT_SECRET=change_this
FRONTEND_URL=http://localhost:3000
```

4. Start dev server:

```powershell
npm run dev
# or
npm start
```

Notes

- The backend uses Sequelize + `mysql2`. Ensure MySQL is running and the database specified by `DB_NAME` exists.
- Models live in `backend/src/models` and the DB config is at `backend/src/config/database.js`.
- The frontend is a simple static site under `frontend/` (not yet created in this repo). Place CSS/JS/html files there.

Useful commands

- Run migrations: `npm run db:migrate`
- Seed DB: `npm run db:seed`

If you want, I can scaffold the `frontend/` folder with the listed files or help connect the backend to an existing MySQL database.