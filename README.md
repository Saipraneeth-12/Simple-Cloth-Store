# OneStep — Clothing E-Commerce Platform

🌐 **Live Demo:** https://69cfa81c05c70d05b9812fd3--simpleclothstore.netlify.app

A full-stack clothing store with AI-powered search, dual roles (Customer & Admin), and Clerk authentication.

## Tech Stack

**Frontend** — React, Vite, Bootstrap, React Router, Clerk  
**Backend** — Node.js, Express, MongoDB Atlas, Mongoose, Clerk Express  
**AI** — Google Gemini API (natural language product filtering)

## Project Structure

```
SimpleClothStore/
├── Client/          # React frontend (Vite)
└── Server/          # Express backend
```

## Features

- AI-powered search — type anything like "blue casual shirts for men" and Gemini extracts filters
- Customer & Admin roles
- Shopping cart, order placement, order history
- Seller account upgrade
- Location-based delivery display
- Horizontal scrollable product rows on home page
- Fully connected to MongoDB Atlas

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Clerk account
- Google Gemini API key

### Backend

```bash
cd Server
npm install
npm run dev
```

Create `Server/.env`:
```
PORT=4000
URL=your_mongodb_connection_string
CLERK_SECRET_KEY=your_clerk_secret
GEMINI_API_KEY=your_gemini_key
ADMIN_EMAIL=your_admin_email
```

### Frontend

```bash
cd Client
npm install
npm run dev
```

Create `Client/.env.local`:
```
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_BASE_URL=http://localhost:4000
```

## Deployment

| Service | Platform |
|---------|----------|
| Frontend | Netlify |
| Backend | Render |
| Database | MongoDB Atlas |

### Render (Backend)
- Root directory: `Server`
- Build command: `npm install`
- Start command: `npm start`
- Add all env vars from `Server/.env`

### Netlify (Frontend)
- Base directory: `Client`
- Build command: `npm run build`
- Publish directory: `Client/dist`
- Add `VITE_CLERK_PUBLISHABLE_KEY` and `VITE_API_BASE_URL` as env vars

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/user-Api/user` | Get all customers |
| POST | `/user-Api/user` | Create/check user |
| POST | `/user-Api/user/cart` | Add to cart |
| DELETE | `/user-Api/user/cart` | Remove from cart |
| POST | `/user-Api/user/history` | Place order |
| GET | `/brand-Api/brands/:wearType` | Get products by type |
| POST | `/brand-Api/brands/filter` | Filter products |
| POST | `/brand-Api/brands/add` | Add new product |
| GET | `/admin-Api/admin` | Get all admins |
| POST | `/admin-Api/admin/orders` | Add order to admin |
| POST | `/gemini-api/process-input` | Extract filters from natural language |
