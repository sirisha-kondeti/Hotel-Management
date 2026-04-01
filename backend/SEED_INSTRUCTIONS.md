# 🌱 Database Seeding Instructions

## Quick Start

### 1. Ensure MongoDB is Running
```bash
# Local MongoDB
mongod

# OR use MongoDB Atlas connection string in .env
```

### 2. Verify .env Configuration
```env
MONGO_URI=mongodb://localhost:27017/hotel-booking
# OR
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/hotel-booking
```

### 3. Run Seed Script
```bash
cd backend
npm run seed
```

## Expected Output

```
✅ MongoDB Connected
🗑️  Existing rooms removed
✅ 20 rooms inserted successfully

📊 Room Summary:
   Single Rooms: 3
   Double Rooms: 4
   Deluxe Rooms: 4
   Suites: 3
   Family Rooms: 3
   Premium Rooms: 3

💰 Price Range: ₹1200 - ₹9000
```

## What Gets Seeded

### 20 Realistic Hotel Rooms:

**Budget Options (₹1200-1800)**
- Single Economy Room
- Budget Room
- Comfort Single Room

**Standard Rooms (₹2200-2500)**
- Standard Double Room
- Garden View Double
- Twin Bed Room

**Deluxe Rooms (₹3200-4200)**
- Deluxe City View Room
- Executive Double Room
- Deluxe Sea View Room
- Deluxe Pool View Room
- Business Class Room

**Suites (₹6500-9000)**
- Luxury Suite
- Honeymoon Suite
- Presidential Suite

**Family Rooms (₹4800-6200)**
- Family Suite
- Family Deluxe Room
- Luxury Family Suite

**Premium Rooms (₹4500-7200)**
- Premium King Room
- Premium Suite with Terrace
- Premium Ocean View Suite

## Room Features

Each room includes:
- ✅ Unique room number
- ✅ Room type classification
- ✅ Realistic pricing (₹1200-9000)
- ✅ Guest capacity (1-6 people)
- ✅ Multiple amenities (WiFi, AC, TV, etc.)
- ✅ Professional descriptions
- ✅ High-quality Unsplash images (2 per room)
- ✅ Availability status

## Common Amenities Included

- WiFi
- AC
- TV / Smart TV
- Breakfast
- Room Service
- Mini Bar
- Balcony
- City View / Sea View / Garden View / Pool View
- Jacuzzi
- Living Area
- Dining Area
- Kitchenette
- Parking
- Swimming Pool Access
- Premium Toiletries
- Coffee Machine
- Work Desk
- Butler Service (Premium)
- Kids Amenities (Family)

## Troubleshooting

### Error: Cannot connect to MongoDB
```bash
# Check if MongoDB is running
mongod --version

# Verify MONGO_URI in .env file
```

### Error: Module not found
```bash
# Install dependencies
npm install
```

### Error: Room model not found
```bash
# Ensure RoomModel.js exists in backend/models/
# Check import path in seedRooms.js
```

## Re-running the Seed

The script automatically:
1. Removes all existing rooms
2. Inserts fresh data

Safe to run multiple times.

## Verify Seeded Data

### Using MongoDB Compass
1. Connect to your database
2. Navigate to `hotel-booking` database
3. Open `rooms` collection
4. View 20 seeded rooms

### Using MongoDB Shell
```bash
mongosh
use hotel-booking
db.rooms.countDocuments()  # Should return 20
db.rooms.find().pretty()
```

### Using Your Application
1. Start backend: `npm run dev`
2. Start frontend: `npm run dev`
3. Navigate to rooms page
4. See all 20 rooms displayed

## Next Steps

After seeding:
1. ✅ Start your backend server
2. ✅ Start your frontend
3. ✅ Browse rooms in the application
4. ✅ Test booking functionality
5. ✅ Test filtering by type/price

---

**Seed Status: ✅ Ready to Use**

Run `npm run seed` anytime to reset room data!
