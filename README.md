# Mini CRM — Lead Tracking App

Stack: React.js (frontend) + Node.js/Express (backend) + MySQL (database)

---

## 1. What you need to install first (one-time setup)

### A. Node.js
1. Go to https://nodejs.org and download the **LTS version**.
2. Install it (Next → Next → Finish).
3. Check it worked — open a terminal (Command Prompt / VS Code terminal) and run:
   ```
   node -v
   npm -v
   ```
   Both should print a version number.

### B. MySQL
1. Download MySQL Community Server: https://dev.mysql.com/downloads/installer/
2. During install, it will ask you to set a **root password** — remember this, you'll need it.
3. Optional but recommended: install **MySQL Workbench** (comes with the installer) — a visual tool to see your database.

### C. VS Code Extensions (optional but helpful)
- "ES7+ React/Redux/React-Native snippets"
- "MySQL" (by Jun Han) — to view tables inside VS Code

---

## 2. Project setup

Unzip this folder and open it in VS Code (`File > Open Folder` → select `mini-crm`).

You will see two folders:
```
mini-crm/
  backend/     → Node.js + Express + MySQL API
  frontend/    → React app (Vite)
```

### Step 1: Create the database
Open a terminal in VS Code, then run:
```
mysql -u root -p
```
Enter your MySQL root password. Then paste the contents of `backend/schema.sql`
(or simply run: `source backend/schema.sql;` if your terminal is inside the backend folder — adjust path as needed).

Easiest way: open MySQL Workbench → open `backend/schema.sql` → click the lightning bolt (Execute) icon.

This creates the `mini_crm` database with `users` and `leads` tables.

### Step 2: Configure backend environment variables
Inside `backend/`, copy `.env.example` and rename the copy to `.env`.
Open `.env` and fill in your real MySQL password:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_NAME=mini_crm
JWT_SECRET=any_random_long_string_here
```

### Step 3: Install & run the backend
In VS Code terminal:
```
cd backend
npm install
npm run dev
```
You should see: `Server running on http://localhost:5000`

Leave this terminal running. Open a **new terminal** (VS Code: `Terminal > New Terminal`) for the frontend.

### Step 4: Install & run the frontend
```
cd frontend
npm install
npm run dev
```
It will show a local URL, usually `http://localhost:3000` — open that in your browser.

---

## 3. Using the app

1. Go to `http://localhost:3000` → you'll be redirected to Login.
2. Click **Sign up** → create an account.
3. You'll land on the Dashboard (empty at first).
4. Click **+ Add Lead** → fill customer details → Save.
5. Go to **Leads** → see your list, search/filter by status.
6. Click any lead card → update status, set follow-up date, or delete it.
7. Go back to **Dashboard** → see live stats and charts update.

---

## 4. Common problems

- **"Cannot connect to MySQL" error in backend terminal**: check your `.env` password matches your actual MySQL root password, and that MySQL service is running (search "Services" in Windows → check "MySQL80" is running).
- **"Port 5000 already in use"**: change `PORT` in `.env` to `5001`, and update `baseURL` in `frontend/src/api.js` to match.
- **Frontend shows blank page**: make sure backend terminal is still running (both servers need to run at the same time, in two separate terminals).
- **CORS error in browser console**: make sure backend is running on port 5000 exactly as configured.

---

## 5. Project structure reference

```
backend/
  config/db.js           → MySQL connection
  controllers/            → business logic (auth, leads)
  routes/                 → API endpoints
  middleware/authMiddleware.js → protects routes with JWT
  schema.sql              → database tables
  index.js                → server entry point

frontend/src/
  pages/                  → Login, Signup, Dashboard, Leads, AddLead, LeadDetail
  components/Navbar.jsx
  api.js                  → axios instance with auth token
  styles.css              → all styling
```

## 6. Ideas to extend (for your "unique feature" viva answer)

- Auto follow-up email/SMS reminders (use a cron job + nodemailer)
- CSV/PDF export of leads
- Multi-user teams (assign leads to different salespeople)
- Lead source performance chart (which channel converts best)
