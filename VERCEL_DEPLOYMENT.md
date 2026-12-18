# Vercel Deployment - Environment Variables Configuration

This document specifies the exact environment variables required for each Vercel project.

---

## Project Structure on Vercel

You will create **TWO separate Vercel projects** from the **same GitHub repository**:

| Project | Vercel Project Name | Root Directory | Framework |
|---------|---------------------|----------------|-----------|
| **Frontend** | `cafe-together-frontend` | `frontend/` | Vite |
| **Backend** | `cafe-together-api` | `backend/` | Node.js |

---

## Backend Vercel Project (`cafe-together-api`)

**Root Directory:** `backend/`

### Required Environment Variables

| Variable | Description | Example Value | Required |
|----------|-------------|---------------|----------|
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/cafe-together?retryWrites=true&w=majority` | ✅ Yes |
| `JWT_SECRET` | Secret key for JWT token signing (generate with: `openssl rand -base64 32`) | `a1b2c3d4e5f6...` (64+ chars) | ✅ Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key (Test mode) | `sk_test_...` | ✅ Yes (for payments) |
| `CLIENT_URL` | Production frontend URL (used for CORS & Stripe redirects) | `https://cafe-together-frontend.vercel.app` | ✅ Yes |
| `NODE_ENV` | Environment mode | `production` | ✅ Yes |

### Optional Environment Variables

| Variable | Description | Example Value | Required |
|----------|-------------|---------------|----------|
| `JWT_EXPIRES_IN` | Token expiration in seconds | `604800` (7 days) | No (default: 7d) |
| `FRONTEND_URL` | Alternative frontend URL (fallback for CORS) | `https://cafe-together-frontend.vercel.app` | No |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (for reference) | `pk_test_...` | No |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret | `whsec_...` | No (for webhooks) |
| `SMTP_HOST` | Email SMTP host | `smtp.gmail.com` | No |
| `SMTP_PORT` | Email SMTP port | `587` | No |
| `SMTP_SECURE` | Use SSL/TLS | `false` | No |
| `SMTP_USER` | Email username | `your-email@gmail.com` | No |
| `SMTP_PASS` | Email app password | `your-app-password` | No |
| `CONTACT_RECEIVER_EMAIL` | Email to receive contact forms | `your-email@gmail.com` | No |

### Vercel Project Settings for Backend

- **Build Command:** `npm run vercel-build` (or leave empty - outputs "Backend build completed")
- **Output Directory:** `.` (root)
- **Install Command:** `npm install`
- **Dev Command:** `npm run dev`
- **Node.js Version:** 18.x or 20.x

---

## Frontend Vercel Project (`cafe-together-frontend`)

**Root Directory:** `frontend/`

### Required Environment Variables

| Variable | Description | Example Value | Required |
|----------|-------------|---------------|----------|
| `VITE_API_URL` | **Full URL of deployed backend API** (no trailing slash) | `https://cafe-together-api.vercel.app` | ✅ Yes |

### Optional Environment Variables

| Variable | Description | Example Value | Required |
|----------|-------------|---------------|----------|
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (if using Stripe.js on frontend) | `pk_test_...` | No |
| `VITE_APP_NAME` | Application name | `Cafe Together` | No |
| `VITE_APP_URL` | Frontend URL (for reference) | `https://cafe-together-frontend.vercel.app` | No |

### Vercel Project Settings for Frontend

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`
- **Dev Command:** `npm run dev`
- **Node.js Version:** 18.x or 20.x

---

## Critical Configuration Notes

### 1. API URL Format
- **Frontend `VITE_API_URL`** must be the **full backend URL** including `https://`
- **Do NOT** include `/api` suffix - the frontend API client adds it automatically
- Example: `https://cafe-together-api.vercel.app` (correct)
- Example: `https://cafe-together-api.vercel.app/api` (wrong - causes double `/api/api`)

### 2. CORS Configuration
The backend CORS allows:
- `CLIENT_URL` (primary)
- `FRONTEND_URL` (fallback)
- `http://localhost:5173` (local development)
- `http://localhost:3000` (alternative local)
- Any `*.vercel.app` domain in production

### 3. Stripe Checkout URLs
Stripe success/cancel URLs are built from `CLIENT_URL`:
- Success: `${CLIENT_URL}/payment-processing?session_id={CHECKOUT_SESSION_ID}&order_id=${orderId}&status=success`
- Cancel: `${CLIENT_URL}/payment-processing?order_id=${orderId}&status=cancel`

### 4. JWT Secret
- **Never expose** `JWT_SECRET` to the frontend
- Only set in **Backend** Vercel project
- Generate secure secret: `openssl rand -base64 32`

### 5. MongoDB Atlas
- Ensure **Network Access** allows `0.0.0.0/0` (all IPs) for Vercel serverless functions
- Or add Vercel's IP ranges if restricting access

---

## Deployment Order

1. **Deploy Backend first** (`cafe-together-api`)
   - Get the backend URL (e.g., `https://cafe-together-api.vercel.app`)
   
2. **Deploy Frontend** (`cafe-together-frontend`)
   - Set `VITE_API_URL` to the backend URL from step 1
   - Set `CLIENT_URL` in backend to the frontend URL after frontend deploys
   - Redeploy backend if `CLIENT_URL` changed

---

## Verification Checklist

After deployment, verify:

- [ ] Backend health check: `GET https://your-backend.vercel.app/api/health` returns `{ "status": "ok", "mongodb": "connected" }`
- [ ] Frontend loads without console errors
- [ ] User registration/login works
- [ ] Products load from backend API
- [ ] Cart → Checkout → Stripe flow works (test mode)
- [ ] Order confirmation page loads after payment
- [ ] Contact form submits successfully