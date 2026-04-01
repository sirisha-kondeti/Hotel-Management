import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRoomById, createBooking } from '../services/api';
import { useAuth } from '../context/AuthContext';
import BookingForm from '../components/booking/BookingForm';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import { showSuccess, showError } from '../utils/toast';
import { FaUsers, FaBed, FaWifi, FaTv, FaSnowflake } from 'react-icons/fa';

const RoomDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    fetchRoom();
  }, [id]);

  const fetchRoom = async () => {
    try {
      const { data } = await getRoomById(id);
      setRoom(data);
    } catch (error) {
      showError('Failed to fetch room details');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (bookingData) => {
    if (!isAuthenticated) {
      showError('Please login to book a room');
      navigate('/login');
      return;
    }

    try {
      const { data } = await createBooking({
        roomId: id,
        ...bookingData
      });
      showSuccess('Booking created successfully!');
      setShowBookingModal(false);
      navigate('/checkout', { state: { booking: data } });
    } catch (error) {
      showError(error.response?.data?.message || 'Booking failed');
    }
  };

  if (loading) return <Loader />;
  if (!room) return <div className="text-center py-20">Room not found</div>;

  const imageUrl = room.images?.[0] 
    ? `http://localhost:5000${room.images[0]}` 
    : 'https://via.placeholder.com/800x600?text=Room+Image';

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <img src={imageUrl} alt={room.name} className="w-full h-96 object-cover rounded-xl shadow-lg" />
          
          {room.images?.length > 1 && (
            <div className="grid grid-cols-4 gap-4 mt-4">
              {room.images.slice(1, 5).map((img, index) => (
                <img
                  key={index}
                  src={`http://localhost:5000${img}`}
                  alt={`${room.name} ${index + 2}`}
                  className="w-full h-24 object-cover rounded-lg"
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">{room.name}</h1>
              <span className="bg-primary text-white px-4 py-2 rounded-full">{room.category}</span>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-secondary">${room.price}</p>
              <p className="text-gray-600">per night</p>
            </div>
          </div>

          <p className="text-gray-700 text-lg mb-6">{room.description}</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center space-x-2 text-gray-700">
              <FaUsers className="text-primary text-xl" />
              <span>Capacity: {room.capacity} guests</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <FaBed className="text-primary text-xl" />
              <span>Size: {room.size} sq ft</span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-4">Amenities</h3>
            <div className="grid grid-cols-2 gap-3">
              {room.amenities?.map((amenity, index) => (
                <div key={index} className="flex items-center space-x-2 text-gray-700">
                  <span className="text-primary">✓</span>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowBookingModal(true)}
            className="btn-primary w-full text-xl"
            disabled={!room.isAvailable}
          >
            {room.isAvailable ? 'Book Now' : 'Not Available'}
          </button>
        </div>
      </div>

      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title="Book Your Stay"
      >
        <BookingForm
          room={room}
          onSubmit={handleBooking}
          onClose={() => setShowBookingModal(false)}
        />
      </Modal>
    </div>
  );
};

export default RoomDetail;
