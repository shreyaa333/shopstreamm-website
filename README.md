# ShopStream — Premium Indian Fashion E-Commerce

A full-stack, production-ready fashion e-commerce platform inspired by Myntra, AJIO, and Nykaa Fashion. Built with a Royal Violet (#7C3AED) + Black (#0F0F12) theme, glassmorphism, and smooth Framer Motion animations.

## Stack

- **Frontend:** React 18 (Vite), Tailwind CSS, Framer Motion, React Router v6, Axios, react-hot-toast, lucide-react
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth, Cloudinary, Multer
- **Structure:** Clean MVC on the backend (models / controllers / routes / middleware / config / utils)

## Folder Structure

```
shopstream/
├── backend/
│   ├── config/         # db.js, cloudinary.js
│   ├── controllers/     # auth, product, cart, wishlist, user
│   ├── middleware/       # auth, admin, error handling, upload, asyncHandler
│   ├── models/           # User, Product, Cart, Wishlist
│   ├── routes/           # authRoutes, productRoutes, cartRoutes, wishlistRoutes, userRoutes
│   ├── utils/             # generateToken, apiFeatures (search/filter/sort/paginate)
│   ├── server.js
│   ├── seed.js            # optional: creates an admin user + sample products
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/            # axios instance + service files per resource
    │   ├── context/        # AuthContext, CartContext, WishlistContext
    │   ├── components/     # Navbar, Footer, ProductCard, FilterSidebar, etc.
    │   ├── pages/           # Home, Products, ProductDetails, Cart, Login, Signup,
    │   │                     # Profile, Wishlist, AdminDashboard, NotFound
    │   ├── App.jsx
    │   └── main.jsx
    ├── tailwind.config.js
    ├── package.json
    └── .env.example
```

## Getting Started

### 1. Backend

```bash
cd backend
cp .env.example .env      # fill in your MongoDB URI, JWT secret, Cloudinary keys
npm install
npm run dev                # starts on http://localhost:5000
```

Optional — seed an admin account and two sample products:

```bash
node seed.js
# creates admin@shopstream.in / Admin@123
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                 # starts on http://localhost:5173
```

The Vite dev server also proxies `/api` to `localhost:5000`, so the app works even without setting `.env` in development.

## Environment Variables

**backend/.env**
```
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_random_secret
JWT_EXPIRES_IN=30d
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

**frontend/.env**
```
VITE_API_URL=http://localhost:5000/api
```

## Key API Endpoints

| Method | Route | Access | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Create account |
| POST | /api/auth/login | Public | Login, returns JWT |
| GET | /api/auth/me | Private | Current user profile |
| PUT | /api/auth/me | Private | Update profile |
| GET | /api/products | Public | List, search `?search=`, filter `?category=&minPrice=&maxPrice=&size=&color=`, sort `?sort=priceAsc\|priceDesc\|newest\|rating\|popular`, paginate `?page=&limit=` |
| GET | /api/products/featured | Public | Featured products |
| GET | /api/products/:id | Public | Product detail |
| POST | /api/products | Admin | Create (multipart, `images` field, up to 6) |
| PUT | /api/products/:id | Admin | Update |
| DELETE | /api/products/:id | Admin | Delete |
| POST | /api/products/:id/reviews | Private | Add a review |
| GET/POST/PUT/DELETE | /api/cart | Private | Cart CRUD |
| GET/POST | /api/wishlist | Private | Wishlist get / toggle |
| GET/DELETE | /api/users | Admin | User management |

## Design System

- **Colors:** Royal Violet `#7C3AED` (gradient to `#4C1D95`), Ink Black `#0F0F12`, Gold accent `#D4AF37` for festive/premium highlights
- **Type:** Playfair Display (display/headings) + Manrope (body)
- **Motifs:** Glassmorphism navbars/badges, soft-shadow cards, rounded-3xl corners, gradient CTAs with glow, staggered scroll-reveal animations, sticky navbar, animated mobile drawer, shimmer loading skeletons

## Notes for Production

- Deploy backend to Render/Railway and frontend to Netlify/Vercel; set `CLIENT_URL` and `VITE_API_URL` accordingly.
- Swap Multer's memory storage upload straight to Cloudinary (already wired) — no local disk writes needed in production.
- Add rate limiting (e.g. `express-rate-limit`) and helmet for hardened production security before going live.
- The cart/wishlist/review flows assume a logged-in user; guest cart merging on login is a good next enhancement.
