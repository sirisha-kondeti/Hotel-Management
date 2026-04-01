import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Room from './models/Room.js';
import User from './models/User.js';

dotenv.config();

const rooms = [
  {
    name: 'Deluxe Ocean View',
    category: 'Deluxe',
    price: 250,
    description: 'Spacious deluxe room with stunning ocean views, king-size bed, and modern amenities.',
    capacity: 2,
    size: 450,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Ocean View', 'Room Service'],
    images: [],
    isAvailable: true
  },
  {
    name: 'Presidential Suite',
    category: 'Presidential',
    price: 800,
    description: 'Luxurious presidential suite with separate living area, jacuzzi, and panoramic city views.',
    capacity: 4,
    size: 1200,
    amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Mini Bar', 'Jacuzzi', 'Butler Service', 'City View'],
    images: [],
    isAvailable: true
  },
  {
    name: 'Standard Single Room',
    category: 'Single',
    price: 100,
    description: 'Comfortable single room perfect for solo travelers with all essential amenities.',
    capacity: 1,
    size: 250,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Work Desk'],
    images: [],
    isAvailable: true
  },
  {
    name: 'Family Suite',
    category: 'Suite',
    price: 450,
    description: 'Spacious family suite with two bedrooms, living area, and kitchenette.',
    capacity: 6,
    size: 900,
    amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Kitchenette', 'Dining Area', 'Balcony'],
    images: [],
    isAvailable: true
  },
  {
    name: 'Double Comfort Room',
    category: 'Double',
    price: 180,
    description: 'Cozy double room with two queen beds, perfect for friends or family.',
    capacity: 4,
    size: 400,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Coffee Maker', 'Safe'],
    images: [],
    isAvailable: true
  },
  {
    name: 'Honeymoon Suite',
    category: 'Suite',
    price: 500,
    description: 'Romantic suite with king bed, private balcony, and champagne on arrival.',
    capacity: 2,
    size: 600,
    amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Jacuzzi', 'Private Balcony', 'Champagne'],
    images: [],
    isAvailable: true
  },
  {
    name: 'Business Deluxe',
    category: 'Deluxe',
    price: 280,
    description: 'Perfect for business travelers with work desk, high-speed internet, and meeting area.',
    capacity: 2,
    size: 500,
    amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Work Desk', 'Printer', 'Coffee Machine'],
    images: [],
    isAvailable: true
  },
  {
    name: 'Garden View Single',
    category: 'Single',
    price: 120,
    description: 'Peaceful single room overlooking beautiful hotel gardens.',
    capacity: 1,
    size: 280,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Garden View', 'Mini Fridge'],
    images: [],
    isAvailable: true
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Clear existing data
    await Room.deleteMany({});
    console.log('Cleared existing rooms');

    // Insert sample rooms
    await Room.insertMany(rooms);
    console.log('Sample rooms added successfully');

    // Create admin user if not exists
    const adminExists = await User.findOne({ email: 'admin@hotel.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@hotel.com',
        password: 'admin123',
        phone: '1234567890',
        role: 'admin'
      });
      console.log('Admin user created');
    }

    // Create test user if not exists
    const userExists = await User.findOne({ email: 'user@test.com' });
    if (!userExists) {
      await User.create({
        name: 'Test User',
        email: 'user@test.com',
        password: 'user123',
        phone: '0987654321',
        role: 'user'
      });
      console.log('Test user created');
    }

    console.log('Database seeded successfully!');
    console.log('\nLogin Credentials:');
    console.log('Admin - Email: admin@hotel.com, Password: admin123');
    console.log('User - Email: user@test.com, Password: user123');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
