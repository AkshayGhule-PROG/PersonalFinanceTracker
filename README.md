# Personal Finance Tracker

A **modern, professional full-stack web application** for tracking personal income and expenses with real-time insights, beautiful charts, and smart data export.

**🎨 Built with:** React 18 + Tailwind CSS + GSAP | Node.js/Express | SQLite | JWT Auth  
**✨ Features:** User accounts, expense tracking, visual analytics, CSV export, real-time charts

---

## 📦 Quick Links

- **Live Demo:** `http://localhost:3000` (after setup)
- **API Docs:** `http://localhost:5001/api`
- **GitHub:** Create your own repo with instructions below
- **Tech Stack:** React, Tailwind CSS, GSAP, Express, SQLite, JWT, Chart.js

---

## ⚡ 5-Minute Quick Start

### Prerequisites Check

```bash
node --version  # Should be v16+
npm --version   # Should be v8+
```

### Step 1: Extract & Install (3 minutes)

```bash
# Navigate to the project
cd personal-finance-tracker

# Install backend
cd backend
npm install

# Open new terminal - Install frontend
cd ../frontend
npm install
```

✅ **Done!** Node dependencies are installed.

### Step 2: Start Both Servers (2 minutes)

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
Expected output:
```
Database initialized successfully
Server running on http://localhost:5001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Expected output:
```
VITE v4.5.14 ready in XXX ms
➜ Local: http://localhost:3000/
```

### Step 3: Open Browser

Go to: **http://localhost:3000** 🎉

---

## 📋 Full Setup Guide (Detailed)

### 1. System Requirements

| Requirement | Version | Download |
|-----------|---------|----------|
| Node.js | v16.0.0+ | [nodejs.org](https://nodejs.org/) |
| npm | v8.0.0+ | Included with Node.js |
| Git | (optional) | [git-scm.com](https://git-scm.com/) |

**Verify Installation:**
```bash
node --version    # v18.0.0 or higher
npm --version     # v9.0.0 or higher
git --version     # optional
```

---

### 2. Extract the Project

```bash
# Download the zip file and extract it
unzip personal-finance-tracker.zip

# Navigate to project
cd personal-finance-tracker
ls  # Should see: backend/, frontend/, README.md, .gitignore
```

---

### 3. Backend Setup

```bash
cd backend

# Install dependencies (takes ~1 minute)
npm install

# Expected packages:
# ✓ express (web server)
# ✓ sqlite3 (database)
# ✓ bcrypt (password hashing)
# ✓ jsonwebtoken (JWT auth)
# ✓ cors (cross-origin requests)
# ✓ dotenv (environment variables)

# Check successful install
npm list | head -20
```

**Environment Variables** (already configured):
- File: `backend/.env`
- Contents: `PORT=5001`, `JWT_SECRET=your-secret`, `NODE_ENV=development`
- ℹ️ No changes needed for local development

**Database** (auto-creates):
- SQLite file: `backend/db/finance.db`
- Creates on first `npm start`
- Schema: `users` table + `transactions` table
- Data persists between restarts

---

### 4. Frontend Setup

```bash
cd ../frontend

# Install dependencies (takes ~1 minute)
npm install

# Expected packages:
# ✓ react & react-dom (UI framework)
# ✓ vite (dev server & build tool)
# ✓ tailwindcss (styling)
# ✓ gsap (animations)
# ✓ chart.js (charts)
# ✓ axios (HTTP client)
# ✓ papaparse (CSV export)

npm list | head -20
```

**Tailwind CSS** (auto-generated):
- Config: `tailwind.config.js` ✓
- PostCSS: `postcss.config.js` ✓
- Styles: `src/styles.css` (already imports Tailwind)

---

### 5. Start the Application

**Terminal 1 - Backend API Server:**
```bash
cd backend
npm start

# Should output:
# Database initialized successfully
# Server running on http://localhost:5001
# [Press Ctrl+C to stop]
```

**Terminal 2 - Frontend Dev Server:**
```bash
cd frontend
npm run dev

# Should output:
# VITE v4.5.14 ready in 420 ms
# ➜ Local: http://localhost:3000/
# ➜ Network: use --host to expose
# [Press Ctrl+C to stop]
```

**Terminal 3 (Optional) - Monitor database:**
```bash
# Just to verify database exists
cd backend
ls -la db/  # or: dir db\ (Windows)
# Should show: finance.db (size grows as you add transactions)
```

---

## 🎯 How to Test the App

### 1. Create an Account
- **URL:** http://localhost:3000
- **Click:** "Create Account"
- **Enter:** 
  - Email: `testuser@example.com`
  - Password: `TestPass123`
- **Click:** "Get Started"
- ✅ Should see: Success message → Auto redirect to Login

### 2. Login
- **Email:** `testuser@example.com`
- **Password:** `TestPass123`
- **Click:** "Sign In"
- ✅ Should see: Dashboard with stats

### 3. Add a Transaction
- **In Dashboard → "Add Transaction" card**
- Fill:
  - Type: `Expense`
  - Category: `Food`
  - Amount: `25.50`
  - Date: Today
  - Description: `Lunch order`
- **Click:** "Add Transaction"
- ✅ Should appear in transaction list + stats update

### 4. Add Another Transaction (Income)
- Type: `Income`
- Category: `Salary`
- Amount: `5000`
- Date: Today
- **Add Transaction**
- ✅ Income total and savings rate update

### 5. Filter Transactions
- **In "Filter Transactions" card**
- Set Start Date: `2024-01-01`
- **List updates instantly**
- ✅ Only shows filtered transactions

### 6. Export to CSV
- **In Transaction card, click:** "📥 Export CSV"
- ✅ File downloads: `transactions_2024-01-15.csv`
- **Open in Excel** → All columns appear correctly

### 7. View Charts
- **Scroll to bottom of page**
- **See:** Pie chart (spending by category) + Summary stats
- ✅ Charts render with correct data

### 8. Logout & Verify Data Persistence
- **Click:** Logout button
- **Restart backend:** `npm start` (in backend folder)
- **Login again** → All transactions still there! ✓

### 9. Test Data Privacy
- **Open second browser window** (or incognito)
- **Signup:** Different email
- **Add transactions** as new user
- **In first browser:** Existing data unchanged
- ✅ Users cannot see each other's data

---

## 🏗️ Project Structure

```
personal-finance-tracker/
│
├── README.md ......................... (this file)
├── .gitignore ........................ (git ignore rules)
│
├── backend/ .......................... (Node.js/Express server)
│   ├── server.js ..................... (main entry point)
│   ├── package.json .................. (dependencies)
│   ├── .env .......................... (environment variables)
│   │
│   ├── db/
│   │   ├── database.js ............... (SQLite connection)
│   │   ├── init.js ................... (schema initialization)
│   │   └── finance.db ................ (SQLite file - auto-created)
│   │
│   ├── middleware/
│   │   └── auth.js ................... (JWT authentication)
│   │
│   ├── controllers/
│   │   ├── auth.js ................... (signup/login logic)
│   │   └── transactions.js ........... (CRUD operations)
│   │
│   └── routes/
│       ├── auth.js ................... (POST /auth/signup, /login)
│       └── transactions.js ........... (GET/POST/DELETE /transactions)
│
└── frontend/ ......................... (React + Vite frontend)
    ├── index.html .................... (HTML entry point)
    ├── package.json .................. (dependencies)
    ├── vite.config.js ................ (Vite configuration)
    ├── tailwind.config.js ............ (Tailwind configuration)
    ├── postcss.config.js ............. (PostCSS configuration)
    │
    └── src/
        ├── index.jsx ................. (React entry)
        ├── App.jsx ................... (Root component)
        ├── styles.css ................ (Tailwind + custom styles)
        │
        ├── pages/
        │   ├── Login.jsx ............. (Login form)
        │   ├── Signup.jsx ............ (Registration form)
        │   └── Dashboard.jsx ......... (Main app dashboard)
        │
        └── components/
            ├── TransactionForm.jsx ... (Add transaction form)
            ├── TransactionList.jsx ... (Display transactions)
            ├── Charts.jsx ............. (pie chart + summary)
            └── ExportButton.jsx ....... (CSV export)
```

---

## 🔧 Environment Setup

### Backend `.env` File
Located: `backend/.env`

```env
# Server Configuration
PORT=5001
NODE_ENV=development

# Database
DB_PATH=./db/finance.db

# JWT Authentication
JWT_SECRET=your-secret-key-change-this-in-production
```

**ℹ️ For production:** Change `JWT_SECRET` to a strong random string

### Frontend Configuration
- `vite.config.js` has proxy: `/api` → `http://localhost:5001`
- No env file needed (automatically uses proxy)

---

## 📊 API Endpoints

### Authentication
```bash
# Signup
POST /api/auth/signup
{
  "email": "user@example.com",
  "password": "SecurePass123"
}

# Login (returns JWT token)
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
Response: { "token": "jwt-token...", "user": { "id": 1, "email": "..." } }
```

### Transactions (require Authorization header)
```bash
# Add transaction
POST /api/transactions
Headers: { "Authorization": "Bearer jwt-token" }
Body: {
  "type": "expense|income",
  "category": "Food",
  "amount": 25.50,
  "date": "2024-01-15",
  "description": "Lunch"
}

# Get transactions
GET /api/transactions?startDate=2024-01-01&endDate=2024-12-31&category=Food
Headers: { "Authorization": "Bearer jwt-token" }

# Get statistics
GET /api/transactions/stats?startDate=2024-01-01&endDate=2024-12-31
Headers: { "Authorization": "Bearer jwt-token" }
Response: { "income": 5000, "expenses": 1500, "savingsRate": 70, "byCategory": [...] }

# Delete transaction
DELETE /api/transactions/:id
Headers: { "Authorization": "Bearer jwt-token" }
```

---

## 🐛 Troubleshooting

### "Port 5001 already in use"
```bash
# Find and kill process
# On Windows:
netstat -ano | findstr :5001
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -i :5001
kill -9 <PID>
```

### "Module not found" or Blank Page
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
npm start  # or npm run dev
```

### Database "locked" error
```bash
# Stop all servers
# Delete the database (it will recreate):
rm backend/db/finance.db

# Start backend again
npm start
```

### Styles not loading (Tailwind)
```bash
# Frontend terminal:
npm install -D tailwindcss postcss autoprefixer
npm run dev  # Restart dev server
```

### "Cannot GET /api/..." (Backend not running)
```bash
# Make sure backend terminal is open and shows:
# "Server running on http://localhost:5001"

# If not, start it:
cd backend
npm start
```

---

## 🚀 Build for Production

### Frontend Build
```bash
cd frontend
npm run build

# Creates optimized files in: frontend/dist/
# Output: ~250KB (gzipped)
```

### Backend Deployment
```bash
# Just copy backend folder and run:
cd backend
npm install --production  # Skip dev dependencies
npm start
```

**Environment Variables for Production:**
```env
PORT=5000
NODE_ENV=production
JWT_SECRET=use-a-strong-random-string
DB_PATH=/var/lib/app/finance.db  # Use absolute path
```

---

## 📚 Technology Stack

| Layer | Tech | Version | Purpose |
|-------|------|---------|---------|
| **Frontend** | React | 18.2+ | Dynamic UI |
| | Vite | 4.3+ | Fast dev server |
| | Tailwind CSS | 4.1+ | Styling |
| | GSAP | 3.12+ | Smooth animations |
| | Chart.js | 4.3+ | Data visualization |
| | Axios | 1.4+ | HTTP requests |
| **Backend** | Express | 4.18+ | Web framework |
| | SQLite3 | 5.1+ | Database |
| | bcrypt | 5.1+ | Password hashing |
| | JWT | 9.0+ | Authentication |
| **Other** | PapaParse | 5.4+ | CSV export |

---

## 👥 Multi-User Support

✅ **Built-in Security:**
- User passwords hashed with bcrypt
- JWT tokens for session management
- SQL foreign keys prevent data leaks
- Each user sees only their own transactions

**Test with Multiple Accounts:**
```bash
# User 1
Email: alice@example.com
Password: Alice123

# User 2
Email: bob@example.com
Password: Bob456

# User 1's transactions invisible to User 2 ✓
```

---

## 📝 Features Checklist

- ✅ User authentication (signup/login with password hashing)
- ✅ Create transactions (income/expense with categories)
- ✅ View transaction history with filtering
- ✅ Real-time statistics (income, expenses, savings rate)
- ✅ Visual charts (pie chart by category)
- ✅ Export to CSV
- ✅ Data persistence (survives server restart)
- ✅ Multi-user support with data isolation
- ✅ Modern UI (Tailwind CSS + GSAP animations)
- ✅ Responsive design (mobile-friendly)

---

## 📄 License

This project is open-source and free to use for educational and commercial purposes.

---

## 🤝 Contributing

Want to improve this project? You can:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 💡 Tips for Long-Term Use

1. **Backup your data:**
   ```bash
   cp backend/db/finance.db backend/db/finance.db.backup
   ```

2. **Change JWT secret before sharing:**
   Edit `backend/.env` with a strong random string

3. **Monitor database size:**
   ```bash
   ls -lh backend/db/finance.db  # Check file size
   ```

4. **Update dependencies monthly:**
   ```bash
   npm outdated
   npm update
   ```

---

## 📞 Support

If you encounter issues:
1. Check [Troubleshooting](#-troubleshooting) section
2. Review error messages in terminal
3. Verify all steps in [Quick Start](#-5-minute-quick-start)
4. Ensure ports 3000 and 5001 are available

---

**Last Updated:** April 2, 2026  
**Version:** 1.0.0  
**Status:** ✅ Production-Ready
