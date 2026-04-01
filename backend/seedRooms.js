import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Room from './models/RoomModel.js';

dotenv.config();

const rooms = [
  {
    name: 'Single Economy Room',
    roomNumber: '101',
    type: 'Single',
    pricePerNight: 1200,
    capacity: 1,
    amenities: ['WiFi', 'AC', 'TV', 'Breakfast'],
    description: 'Cozy single room perfect for solo travelers. Features comfortable bedding, work desk, and essential amenities for a pleasant stay.',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Standard Double Room',
    roomNumber: '102',
    type: 'Double',
    pricePerNight: 2200,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'TV', 'Breakfast', 'Room Service', 'Mini Bar'],
    description: 'Spacious double room with modern amenities. Perfect for couples or business travelers seeking comfort and convenience.',
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Deluxe City View Room',
    roomNumber: '201',
    type: 'Deluxe',
    pricePerNight: 3500,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Balcony', 'City View'],
    description: 'Elegant deluxe room offering stunning city views from private balcony. Features premium bedding, modern bathroom, and upscale amenities.',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Luxury Suite',
    roomNumber: '301',
    type: 'Suite',
    pricePerNight: 6500,
    capacity: 3,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Balcony', 'City View', 'Jacuzzi', 'Living Area'],
    description: 'Luxurious suite with separate living area and bedroom. Includes jacuzzi, premium furnishings, and exclusive amenities for an unforgettable experience.',
    images: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Family Suite',
    roomNumber: '302',
    type: 'Family',
    pricePerNight: 5500,
    capacity: 5,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Kitchenette', 'Dining Area', 'Parking'],
    description: 'Spacious family suite with two bedrooms, kitchenette, and dining area. Ideal for families seeking comfort and convenience during their stay.',
    images: [
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Honeymoon Suite',
    roomNumber: '401',
    type: 'Suite',
    pricePerNight: 7500,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Balcony', 'Sea View', 'Jacuzzi', 'Champagne', 'Rose Petals'],
    description: 'Romantic honeymoon suite with breathtaking sea views. Features king-size bed, jacuzzi, private balcony, and complimentary champagne for newlyweds.',
    images: [
      'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=800',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Premium King Room',
    roomNumber: '402',
    type: 'Premium',
    pricePerNight: 4500,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Balcony', 'City View', 'Coffee Machine', 'Premium Toiletries'],
    description: 'Premium king room with luxury bedding and modern amenities. Perfect for discerning travelers who appreciate quality and comfort.',
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Budget Room',
    roomNumber: '103',
    type: 'Single',
    pricePerNight: 1500,
    capacity: 1,
    amenities: ['WiFi', 'AC', 'TV', 'Parking'],
    description: 'Affordable budget room with essential amenities. Clean, comfortable, and perfect for travelers on a budget.',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Executive Double Room',
    roomNumber: '202',
    type: 'Double',
    pricePerNight: 3200,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Work Desk', 'Coffee Machine', 'Parking'],
    description: 'Executive double room designed for business travelers. Features spacious work area, high-speed internet, and premium amenities.',
    images: [
      'https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?w=800',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Deluxe Sea View Room',
    roomNumber: '203',
    type: 'Deluxe',
    pricePerNight: 4200,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Balcony', 'Sea View', 'Premium Bedding'],
    description: 'Deluxe room with panoramic sea views. Wake up to stunning ocean vistas and enjoy luxury amenities throughout your stay.',
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Presidential Suite',
    roomNumber: '501',
    type: 'Suite',
    pricePerNight: 9000,
    capacity: 4,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Balcony', 'Sea View', 'Jacuzzi', 'Living Area', 'Dining Area', 'Butler Service', 'Swimming Pool Access'],
    description: 'Ultimate luxury presidential suite with separate living, dining, and bedroom areas. Includes butler service, private balcony, and exclusive access to premium facilities.',
    images: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
      'https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Garden View Double',
    roomNumber: '104',
    type: 'Double',
    pricePerNight: 2500,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'TV', 'Breakfast', 'Room Service', 'Garden View', 'Parking'],
    description: 'Peaceful double room overlooking lush gardens. Perfect for guests seeking tranquility and natural beauty.',
    images: [
      'https://images.unsplash.com/photo-1631049552240-59c37f38802b?w=800',
      'https://images.unsplash.com/photo-1594560913095-8cf34bda82d3?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Twin Bed Room',
    roomNumber: '105',
    type: 'Double',
    pricePerNight: 2400,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Parking'],
    description: 'Comfortable twin bed room ideal for friends or colleagues traveling together. Features two single beds and modern amenities.',
    images: [
      'https://images.unsplash.com/photo-1598928636135-d146006ff4be?w=800',
      'https://images.unsplash.com/photo-1631049035182-249067d7618e?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Deluxe Pool View Room',
    roomNumber: '204',
    type: 'Deluxe',
    pricePerNight: 3800,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Balcony', 'Pool View', 'Swimming Pool Access'],
    description: 'Deluxe room with stunning pool views and direct access to swimming facilities. Enjoy luxury and relaxation in style.',
    images: [
      'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800',
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Family Deluxe Room',
    roomNumber: '303',
    type: 'Family',
    pricePerNight: 4800,
    capacity: 4,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Connecting Rooms', 'Parking', 'Kids Amenities'],
    description: 'Spacious family deluxe room with connecting option. Includes special amenities for children and plenty of space for the whole family.',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Premium Suite with Terrace',
    roomNumber: '403',
    type: 'Premium',
    pricePerNight: 5800,
    capacity: 3,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Private Terrace', 'City View', 'Jacuzzi', 'Living Area', 'Premium Toiletries'],
    description: 'Premium suite featuring private terrace with city views. Includes jacuzzi, separate living area, and exclusive premium amenities.',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Business Class Room',
    roomNumber: '205',
    type: 'Deluxe',
    pricePerNight: 3600,
    capacity: 2,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Work Desk', 'Printer', 'Coffee Machine', 'Parking'],
    description: 'Business class room equipped with work desk, printer, and high-speed internet. Ideal for corporate travelers.',
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Comfort Single Room',
    roomNumber: '106',
    type: 'Single',
    pricePerNight: 1800,
    capacity: 1,
    amenities: ['WiFi', 'AC', 'TV', 'Breakfast', 'Room Service', 'Work Desk', 'Parking'],
    description: 'Comfortable single room with work desk and essential amenities. Perfect for solo business or leisure travelers.',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Luxury Family Suite',
    roomNumber: '304',
    type: 'Family',
    pricePerNight: 6200,
    capacity: 6,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Kitchenette', 'Dining Area', 'Balcony', 'Living Area', 'Parking', 'Kids Amenities'],
    description: 'Luxury family suite with two bedrooms, full kitchenette, and spacious living area. Perfect for large families seeking premium comfort.',
    images: [
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800'
    ],
    isAvailable: true
  },
  {
    name: 'Premium Ocean View Suite',
    roomNumber: '404',
    type: 'Premium',
    pricePerNight: 7200,
    capacity: 3,
    amenities: ['WiFi', 'AC', 'Smart TV', 'Breakfast', 'Room Service', 'Mini Bar', 'Balcony', 'Sea View', 'Jacuzzi', 'Living Area', 'Swimming Pool Access', 'Premium Toiletries'],
    description: 'Premium ocean view suite with expansive balcony and jacuzzi. Enjoy breathtaking sea views and luxury amenities throughout your stay.',
    images: [
      'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800'
    ],
    isAvailable: true
  }
];

const seedRooms = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    await Room.deleteMany({});
    console.log('🗑️  Existing rooms removed');

    await Room.insertMany(rooms);
    console.log(`✅ ${rooms.length} rooms inserted successfully`);

    console.log('\n📊 Room Summary:');
    console.log(`   Single Rooms: ${rooms.filter(r => r.type === 'Single').length}`);
    console.log(`   Double Rooms: ${rooms.filter(r => r.type === 'Double').length}`);
    console.log(`   Deluxe Rooms: ${rooms.filter(r => r.type === 'Deluxe').length}`);
    console.log(`   Suites: ${rooms.filter(r => r.type === 'Suite').length}`);
    console.log(`   Family Rooms: ${rooms.filter(r => r.type === 'Family').length}`);
    console.log(`   Premium Rooms: ${rooms.filter(r => r.type === 'Premium').length}`);
    console.log(`\n💰 Price Range: ₹${Math.min(...rooms.map(r => r.pricePerNight))} - ₹${Math.max(...rooms.map(r => r.pricePerNight))}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedRooms();
