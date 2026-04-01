# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in new terminal)
cd frontend
npm install
```

### Step 2: Setup Environment Variables

**Backend (.env):**
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/hotel-booking
JWT_SECRET=mysecretkey123456789
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
STRIPE_SECRET_KEY=sk_test_your_stripe_key
CLIENT_URL=http://localhost:5173
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_key
```

### Step 3: Start MongoDB

```bash
# If using local MongoDB
mongod
```

Or use MongoDB Atlas connection string in MONGO_URI

### Step 4: Seed Database (Optional)

```bash
cd backend
node seedData.js
```

This creates:
- 8 sample rooms
- Admin user: admin@hotel.com / admin123
- Test user: user@test.com / user123

### Step 5: Start Servers

```bash
# Backend (from backend folder)
npm run dev

# Frontend (from frontend folder, in new terminal)
npm run dev
```

### Step 6: Access Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 🎯 Test the Application

### As User:
1. Register at http://localhost:5173/register
2. Login and browse rooms
3. Book a room using test card: 4242 4242 4242 4242

### As Admin:
1. Login with: admin@hotel.com / admin123
2. Access admin dashboard
3. Manage rooms and bookings

## 📝 Notes

- For email functionality, use Gmail App Password
- For payments, use Stripe test keys
- MongoDB must be running before starting backend
- Both servers must run simultaneously

## ⚡ Common Commands

```bash
# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd frontend && npm install

# Start backend dev server
cd backend && npm run dev

# Start frontend dev server
cd frontend && npm run dev

# Seed database
cd backend && node seedData.js

# Build frontend for production
cd frontend && npm run build
```

## 🔧 Troubleshooting

**Port already in use:**
```bash
npx kill-port 5000  # Backend
npx kill-port 5173  # Frontend
```

**MongoDB connection error:**
- Check if MongoDB is running
- Verify MONGO_URI in .env

**Module not found:**
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📚 Next Steps

- Read full README.md for detailed documentation
- Customize the application for your needs
- Deploy to production (Heroku, Vercel, etc.)
- Add more features as needed

Happy Coding! 🎉
