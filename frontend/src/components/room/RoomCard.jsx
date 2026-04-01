import { Link } from 'react-router-dom';
import { FaUsers, FaBed } from 'react-icons/fa';

const RoomCard = ({ room }) => {
  const imageUrl = room.images && room.images.length > 0 
    ? `http://localhost:5000${room.images[0]}` 
    : 'https://via.placeholder.com/400x300?text=Room+Image';

  return (
    <div className="card">
      <div className="relative h-64 overflow-hidden">
        <img src={imageUrl} alt={room.name} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full font-semibold">
          ${room.price}/night
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">{room.name}</h3>
          <span className="bg-primary text-white px-3 py-1 rounded-full text-sm">{room.category}</span>
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-2">{room.description}</p>
        
        <div className="flex items-center space-x-4 mb-4 text-gray-600">
          <div className="flex items-center space-x-1">
            <FaUsers />
            <span>{room.capacity} Guests</span>
          </div>
          <div className="flex items-center space-x-1">
            <FaBed />
            <span>{room.size} sq ft</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {room.amenities?.slice(0, 3).map((amenity, index) => (
            <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
              {amenity}
            </span>
          ))}
        </div>
        
        <Link to={`/rooms/${room._id}`} className="block w-full text-center btn-primary">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default RoomCard;
