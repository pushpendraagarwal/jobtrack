# Deployment Guide — JobTrack

## Option A: Render (Backend) + Vercel (Frontend)

### Deploy Backend on Render
1. Push code to GitHub
2. Go to https://render.com → New → Web Service
3. Connect your repo, set:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add Environment Variables:
   - `MONGO_URI` — MongoDB Atlas connection string
   - `JWT_SECRET` — any long random string
   - `JWT_EXPIRE` — `7d`
   - `NODE_ENV` — `production`
   - `PORT` — `9000`
5. Deploy → copy the live URL

### Deploy Frontend on Vercel
1. Go to https://vercel.com → New Project → import repo
2. Set **Root Directory** to `client`
3. Add Environment Variable:
   - `REACT_APP_API_URL` — your Render backend URL (e.g. https://jobtrack-api.onrender.com/api)
4. Update `client/src/api/axiosInstance.js`:
   ```js
   baseURL: process.env.REACT_APP_API_URL || '/api'
   ```
5. Deploy

### Fix CORS for production
In `server/server.js` replace `app.use(cors())` with:
```js
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
}));
```
Add `CLIENT_URL=https://your-app.vercel.app` to Render env vars.

---

## MongoDB Atlas Setup
1. https://cloud.mongodb.com → Create free M0 cluster
2. Database Access → Add user with password
3. Network Access → Add IP `0.0.0.0/0` (allow all)
4. Connect → Drivers → copy Node.js connection string
5. Replace `<password>` and set database name to `jobtrack`
