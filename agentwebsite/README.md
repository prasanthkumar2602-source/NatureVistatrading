# 🌿 Nature Vista Trading — Website

A premium wholesale spice & dry fruits business website with full backend.

## 🚀 Quick Start

### 1. Start Backend Server
```bash
cd backend
npm install
node server.js
```
Backend runs on **http://localhost:3001**

### 2. Start Frontend Dev Server
```bash
# In root directory
npm install
npm run dev
```
Frontend runs on **http://localhost:5173**

---

## 📋 Features

### Frontend
- **Hero Section** — Full-screen banner with animated text, stats & CTAs
- **Product Catalog** — 6 products with category filtering (Spices / Dry Fruits)
- **Quantity Selector** — +/- buttons, Buy disabled until quantity > 0
- **Order Flow** — Product → Order Form → Confirmation
- **Inquiry Form** — Glassmorphism contact form
- **Auth** — Login / Signup with validation
- **Admin Dashboard** — View all orders, inquiries & users (password: `admin123`)
- **Mobile Responsive** — Works on all screen sizes
- **Smooth Animations** — Scroll reveals, hover effects, transitions

### Backend
- **Express.js** with JSON file storage
- **No database needed** — All data stored in `backend/data/` folder
- Data files: `users.json`, `orders.json`, `inquiries.json`
- All data is human-readable JSON — open any file to see entries

---

## 📁 Project Structure

```
agentwebsite/
├── public/images/          # Product images
├── src/
│   ├── components/         # Navbar, Hero, Products, InquiryForm, etc.
│   ├── pages/              # Home, Login, Signup, OrderForm, AdminDashboard
│   ├── App.jsx             # Main app with routing
│   └── index.css           # Tailwind + custom animations
├── backend/
│   ├── server.js           # Express API server
│   ├── data/               # JSON data storage (auto-created)
│   └── package.json
├── index.html
├── vite.config.js
└── package.json
```

---

## 🔧 Admin Dashboard

Visit **http://localhost:5173/admin** or click "Admin Panel" in the footer.

- **Password**: `admin123`
- View all **Orders**, **Inquiries**, and **Registered Users**
- Data refreshes with the Refresh button

You can also directly open the JSON files in `backend/data/` to see raw data.

---

## 🌐 Deployment

### Deploy Frontend (Vercel/Netlify)

1. Build the frontend:
   ```bash
   npm run build
   ```
2. Upload the `dist/` folder to Vercel or Netlify
3. Update the API URL in fetch calls to point to your deployed backend

### Deploy Backend (Railway/Render)

1. Push `backend/` folder to a Git repo
2. Deploy on Railway or Render as a Node.js app
3. Set start command: `node server.js`
4. Update the frontend proxy/API URLs to use the deployed backend URL

---

## 🛒 How It Works

1. **User signs up** → stored in `backend/data/users.json`
2. **User browses products** → selects quantity with +/- buttons
3. **Clicks Buy Now** → redirected to order form with product pre-filled
4. **Submits order** → stored in `backend/data/orders.json` + logged in terminal
5. **Inquiry form** → stored in `backend/data/inquiries.json`
6. **Admin visits /admin** → sees all data in organized tables

---

## 🎨 Tech Stack

| Layer      | Technology              |
|------------|------------------------|
| Frontend   | React 19 + Vite 8      |
| Styling    | Tailwind CSS v4         |
| Routing    | React Router v7         |
| Backend    | Express.js              |
| Storage    | JSON files (no DB)      |
| Fonts      | Playfair Display + Inter|
