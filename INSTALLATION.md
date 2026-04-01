# Installation Instructions

## Complete Step-by-Step Setup Guide

### Prerequisites Check

Before starting, ensure you have:
- [ ] Node.js v16+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] MongoDB installed or Atlas account
- [ ] Git installed (optional)
- [ ] Code editor (VS Code recommended)

---

## Installation Steps

### 1. Navigate to Project Directory

```bash
cd hotel-booking-system
```

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the content from backend/.env and update with your values
```

**Backend .env Configuration:**
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/hotel-booking
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password

# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key

# Frontend URL
CLIENT_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
# Navigate to frontend (from project root)
cd frontend

# Install dependencies
npm install

# Create .env file
# Copy the content from frontend/.env and update with your values
```

**Frontend .env Configuration:**
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
```

### 4. Database Setup

**Option A: Local MongoDB**
```bash
# Start MongoDB service
mongod

# MongoDB will run on mongodb://localhost:27017
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update MONGO_URI in backend/.env

### 5. Seed Database (Optional but Recommended)

```bash
# From backend directory
cd backend
node seedData.js
```

This will create:
- 8 sample hotel rooms
- Admin user (admin@hotel.com / admin123)
- Test user (user@test.com / user123)

### 6. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected: localhost
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

You should see:
```
VITE ready in XXX ms
Local: http://localhost:5173
```

### 7. Access the Application

Open your browser and go to:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

---

## Configuration Details

### Gmail App Password Setup

1. Go to Google Account Settings
2. Security → 2-Step Verification (enable if not enabled)
3. Security → App passwords
4. Select "Mail" and generate password
5. Use this password in EMAIL_PASSWORD

### Stripe Setup

1. Go to https://stripe.com
2. Create account
3. Go to Developers → API keys
4. Copy "Publishable key" → Frontend .env
5. Copy "Secret key" → Backend .env

**Test Cards:**
- Success: 4242 4242 4242 4242
- Decline: 4000 0000 0000 0002

---

## Verification Steps

### 1. Check Backend
```bash
# Test API endpoint
curl http://localhost:5000
# Should return: {"message":"Hotel Booking API is running"}
```

### 2. Check Frontend
- Open http://localhost:5173
- Should see hotel landing page

### 3. Test Registration
- Go to /register
- Create new account
- Should redirect to dashboard

### 4. Test Login
- Go to /login
- Login with test credentials
- Should redirect to dashboard

### 5. Test Admin
- Login with admin@hotel.com / admin123
- Should see admin dashboard

---

## Common Issues & Solutions

### Issue: Port 5000 already in use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Issue: Port 5173 already in use
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill -9
```

### Issue: MongoDB connection failed
- Check if MongoDB is running
- Verify MONGO_URI in .env
- For Atlas: Check IP whitelist

### Issue: Module not found
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Email not sending
- Verify Gmail credentials
- Check if 2FA is enabled
- Use App Password, not regular password

### Issue: Payment not working
- Verify Stripe keys
- Use test card numbers
- Check Stripe dashboard for errors

---

## Project Structure Verification

After installation, your structure should look like:

```
hotel-booking-system/
├── backend/
│   ├── node_modules/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── uploads/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── seedData.js
│   └── server.js
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   ├── .env
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── README.md
├── QUICKSTART.md
├── PROJECT_SUMMARY.md
└── INSTALLATION.md
```

---

## Next Steps

1. ✅ Verify both servers are running
2. ✅ Test user registration and login
3. ✅ Browse rooms and test filtering
4. ✅ Test booking flow
5. ✅ Test payment with test card
6. ✅ Login as admin and explore dashboard
7. ✅ Test admin features (add/edit/delete rooms)

---

## Development Workflow

```bash
# Start development
cd backend && npm run dev    # Terminal 1
cd frontend && npm run dev   # Terminal 2

# Make changes
# Files auto-reload on save

# Test changes in browser
# http://localhost:5173
```

---

## Production Build

### Frontend
```bash
cd frontend
npm run build
# Creates dist/ folder
```

### Backend
```bash
cd backend
npm start
# Runs in production mode
```

---

## Deployment Checklist

- [ ] Update environment variables for production
- [ ] Use production MongoDB database
- [ ] Use production Stripe keys
- [ ] Update CORS settings
- [ ] Enable HTTPS
- [ ] Set NODE_ENV=production
- [ ] Build frontend
- [ ] Deploy backend to hosting service
- [ ] Deploy frontend to hosting service
- [ ] Test all features in production

---

## Support & Resources

- **README.md**: Full documentation
- **QUICKSTART.md**: Quick setup guide
- **PROJECT_SUMMARY.md**: Feature overview
- **Code Comments**: Inline documentation

---

## Success Indicators

You've successfully installed when:
- ✅ Backend runs without errors
- ✅ Frontend loads in browser
- ✅ Can register new user
- ✅ Can login
- ✅ Can view rooms
- ✅ Can create booking
- ✅ Admin dashboard accessible

---

**Installation Complete! 🎉**

Start building your hotel booking platform!
