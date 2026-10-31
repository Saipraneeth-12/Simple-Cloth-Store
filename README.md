# OneStep — Clothing E-Commerce Platform

> A full-stack clothing e-commerce application with AI-powered product search, customer and admin experiences, shopping cart, order management, and location-aware delivery information.

**OneStep (Simple Cloth Store)** is a web-based clothing store built with React, Node.js, Express, MongoDB Atlas, Clerk authentication, and the Google Gemini API. Customers can browse products, search using natural-language descriptions, manage their cart, and place orders. Admin capabilities support product and order management.

<p align="center">
  <a href="https://github.com/Saipraneeth-12/Simple-Cloth-Store">GitHub Repository</a>
  ·
  <a href="https://69cfa81c05c70d05b9812fd3--simpleclothstore.netlify.app">Live Demo</a>
</p>

---

## Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Routes](#api-routes)
- [Deployment](#deployment)
- [Security Notes](#security-notes)
- [Future Improvements](#future-improvements)

---

## Project Overview

Online clothing stores need to make product discovery and order management straightforward. OneStep brings the customer shopping experience and store administration into one application.

A key feature is **AI-powered natural-language product search**. Instead of selecting every filter manually, a customer can enter a phrase such as:

```text
blue casual shirts for men
```

The backend sends the search text to the Google Gemini API to extract product filters. The application can then use those filters to retrieve matching products.

The project also supports customer and admin roles, cart operations, order placement, order history, seller account upgrade, and location-based delivery display.

## Features

### Customer experience

- Browse clothing products by wear type.
- Search and filter products.
- Use natural-language product search powered by Google Gemini.
- Add products to the shopping cart.
- Remove products from the cart.
- Place orders and view order history.
- View location-based delivery information.
- Browse horizontal, scrollable product rows on the home page.

### Admin and store management

- Separate customer and admin roles.
- Admin endpoints for retrieving admin information.
- Add products to the store.
- Manage order information through the admin API.
- Seller account upgrade flow.

### Authentication and data

- Clerk-based authentication.
- Clerk integration in the React frontend and Express backend.
- MongoDB Atlas for application data.
- Mongoose for MongoDB object modeling.

> The feature list reflects the repository's documented functionality. Actual availability in a deployed environment depends on the configured Clerk, Gemini, backend, and database credentials.

---

## Screenshots

Add screenshots captured from the **running application** to the `docs/screenshots/` folder. The filenames below are suggestions. Replace each placeholder with your own screenshot, and remove any section for a screen that is not currently available.

### 1. Home page and product discovery

Show the home page, product categories, and horizontal product rows.

![Home page screenshot](docs/screenshots/home-page.png)

### 2. Product browsing and filtering

Show the product listing and available filtering experience.

![Product browsing screenshot](docs/screenshots/product-browsing.png)

### 3. AI-powered search

Show a natural-language query and the matching product results.

![AI search screenshot](docs/screenshots/ai-search.png)

### 4. Shopping cart

Show the cart with selected products and the available cart actions.

![Shopping cart screenshot](docs/screenshots/shopping-cart.png)

### 5. Admin or seller experience

Show the product management or order management screen, if enabled.

![Admin dashboard screenshot](docs/screenshots/admin-dashboard.png)

**Adding screenshots:** Create `docs/screenshots/` in the repository, place your real PNG/JPG files there using the filenames above, and commit them. GitHub will render the images automatically. Do not leave broken image links in the published README—remove a screenshot section until its image is available.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Bootstrap, React Router |
| Authentication | Clerk |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI integration | Google Gemini API |
| Frontend hosting | Netlify |
| Backend hosting | Render |

### How the AI search works

1. The customer enters a natural-language product query.
2. The frontend sends the input to the backend.
3. The backend calls the Gemini-powered input-processing endpoint.
4. Gemini extracts product-filter information from the text.
5. The application uses the extracted filters to retrieve matching products.
6. The frontend displays the filtered product results.

This allows customers to describe what they want in everyday language rather than manually choosing every filter.

---

## Architecture

```mermaid
flowchart LR
    U[Customer / Admin] --> FE[React + Vite Frontend]
    FE --> AUTH[Clerk Authentication]
    FE --> API[Express REST API]
    API --> DB[(MongoDB Atlas)]
    API --> AI[Gemini API]
    AI --> FILTER[Extracted Product Filters]
    FILTER --> API
    API --> FE
    FE --> UI[Products / Cart / Orders]
```

### Application components

| Component | Responsibility |
|---|---|
| React frontend | Product discovery, shopping cart, customer and admin interface |
| React Router | Client-side navigation |
| Bootstrap | UI styling and responsive layout |
| Clerk | User authentication |
| Express backend | REST API and application business logic |
| MongoDB Atlas | Persistent application data |
| Mongoose | MongoDB schemas and data access |
| Gemini API | Natural-language query interpretation and filter extraction |

---

## Project Structure

The repository separates the frontend (`Client`) and backend (`Server`).

```text
Simple-Cloth-Store/
├── Client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── Server/
│   ├── package.json
│   ├── .env
│   └── ...
│
└── README.md
```

The internal source folders may evolve as the application is developed. Refer to the current `Client` and `Server` directories for the exact implementation.

---

## Getting Started

### Prerequisites

Install or prepare:

- Node.js 18 or later
- npm
- MongoDB Atlas account or a reachable MongoDB instance
- Clerk account and application keys
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/Saipraneeth-12/Simple-Cloth-Store.git
cd Simple-Cloth-Store
```

### 2. Configure and install the backend

```bash
cd Server
npm install
```

Create a `.env` file inside the `Server` directory:

```env
PORT=4000
URL=your_mongodb_connection_string
CLERK_SECRET_KEY=your_clerk_secret_key
GEMINI_API_KEY=your_gemini_api_key
ADMIN_EMAIL=your_admin_email
```

Replace each placeholder with your own value. Do not commit this file.

Start the backend in development mode:

```bash
npm run dev
```

The backend is configured to use port `4000` by default through the documented environment variable.

### 3. Configure and install the frontend

Open a second terminal from the repository root:

```bash
cd Client
npm install
```

Create a `.env.local` file inside the `Client` directory:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_BASE_URL=http://localhost:4000
```

Start the frontend:

```bash
npm run dev
```

Vite will print the local development URL in the terminal. Open that URL in your browser.

### 4. Run both applications

For local development, keep both processes running:

| Application | Command | Configuration |
|---|---|---|
| Backend | `npm run dev` from `Server/` | `Server/.env` |
| Frontend | `npm run dev` from `Client/` | `Client/.env.local` |

---

## Environment Variables

### Backend — `Server/.env`

| Variable | Purpose |
|---|---|
| `PORT` | Port used by the Express server |
| `URL` | MongoDB connection string |
| `CLERK_SECRET_KEY` | Server-side Clerk secret key |
| `GEMINI_API_KEY` | Google Gemini API key |
| `ADMIN_EMAIL` | Admin email configured by the application |

### Frontend — `Client/.env.local`

| Variable | Purpose |
|---|---|
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk publishable key used by the frontend |
| `VITE_API_BASE_URL` | Base URL of the backend API |

Only expose publishable values in frontend environment variables. Never put secret keys, database credentials, or private API keys in variables prefixed with `VITE_`.

---

## API Routes

The repository README documents the following backend routes:

### User API

Base path: `/user-Api/user`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/user-Api/user` | Get all customers |
| `POST` | `/user-Api/user` | Create or check a user |
| `POST` | `/user-Api/user/cart` | Add an item to the cart |
| `DELETE` | `/user-Api/user/cart` | Remove an item from the cart |
| `POST` | `/user-Api/user/history` | Place an order |

### Brand / product API

Base path: `/brand-Api/brands`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/brand-Api/brands/:wearType` | Get products by wear type |
| `POST` | `/brand-Api/brands/filter` | Filter products |
| `POST` | `/brand-Api/brands/add` | Add a product |

### Admin API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/admin-Api/admin` | Get all admins |
| `POST` | `/admin-Api/admin/orders` | Add an order to admin |

### Gemini API

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/gemini-api/process-input` | Extract product filters from natural-language input |

> These paths are reproduced from the repository's documented API list. Check the current Express route definitions for request bodies, response formats, validation rules, and authorization requirements.

---

## Deployment

The repository documents the following deployment setup:

| Component | Platform |
|---|---|
| Frontend | Netlify |
| Backend | Render |
| Database | MongoDB Atlas |

### Deploy the backend on Render

1. Create a new Web Service and connect the GitHub repository.
2. Set the root directory to `Server`.
3. Set the build command to:

   ```bash
   npm install
   ```

4. Set the start command to:

   ```bash
   npm start
   ```

5. Add the required backend environment variables in Render's environment settings.
6. Deploy the service and confirm that it can connect to MongoDB Atlas.

### Deploy the frontend on Netlify

1. Import the GitHub repository into Netlify.
2. Set the base directory to `Client`.
3. Set the build command to:

   ```bash
   npm run build
   ```

4. Set the publish directory to:

   ```text
   Client/dist
   ```

5. Add the frontend environment variables:
   - `VITE_CLERK_PUBLISHABLE_KEY`
   - `VITE_API_BASE_URL` (set this to the deployed backend URL)

6. Deploy the site and test authentication, product loading, AI search, cart operations, and order flows.

> After changing frontend environment variables, trigger a new frontend build so the updated values are included in the Vite bundle. Configure the deployed backend's allowed frontend origin/CORS settings to match the Netlify site.

---

## Security Notes

- Never commit `.env`, `.env.local`, API keys, database connection strings, or Clerk secret keys.
- Keep `CLERK_SECRET_KEY` and `GEMINI_API_KEY` on the server only.
- Validate and authorize protected API operations on the backend; hiding admin UI controls in the frontend is not sufficient authorization.
- Restrict database access and use appropriately scoped MongoDB credentials.
- Use test or anonymized customer data in screenshots and demonstrations.
- Review payment, order, and personal-data handling before using the application for real transactions.

---

## Future Improvements

Possible areas for continued development:

- Add automated frontend and backend tests.
- Add API request validation and consistent error responses.
- Add product pagination, sorting, and more advanced filtering.
- Improve accessibility and mobile shopping experience.
- Add order status tracking and customer notifications.
- Add monitoring, structured logging, and deployment health checks.
- Add product and search analytics for store administrators.

---

## Live Demo and Source Code

- **Live Demo:** https://69cfa81c05c70d05b9812fd3--simpleclothstore.netlify.app
- **GitHub:** https://github.com/Saipraneeth-12/Simple-Cloth-Store

---

*OneStep — A simpler way to discover and shop for clothing.*
