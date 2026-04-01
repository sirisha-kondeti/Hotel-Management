import { format } from 'date-fns';
import { FaCalendar, FaUsers, FaDollarSign } from 'react-icons/fa';

const BookingCard = ({ booking, onCancel }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const imageUrl = booking.room?.images?.[0] 
    ? `http://localhost:5000${booking.room.images[0]}` 
    : 'https://via.placeholder.com/200x150?text=Room';

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="md:flex">
        <div className="md:w-1/3">
          <img src={imageUrl} alt={booking.room?.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="p-6 md:w-2/3">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800">{booking.room?.name}</h3>
              <p className="text-gray-600">{booking.room?.category}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(booking.status)}`}>
              {booking.status}
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <FaCalendar className="text-primary" />
              <div>
                <p className="text-sm">Check-in</p>
                <p className="font-semibold">{format(new Date(booking.checkInDate), 'MMM dd, yyyy')}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-gray-600">
              <FaCalendar className="text-primary" />
              <div>
                <p className="text-sm">Check-out</p>
                <p className="font-semibold">{format(new Date(booking.checkOutDate), 'MMM dd, yyyy')}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-gray-600">
              <FaUsers className="text-primary" />
              <div>
                <p className="text-sm">Guests</p>
                <p className="font-semibold">{booking.numberOfGuests}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-gray-600">
              <FaDollarSign className="text-primary" />
              <div>
                <p className="text-sm">Total Price</p>
                <p className="font-semibold">${booking.totalPrice}</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-sm text-gray-600">Payment Status:</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              booking.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
            }`}>
              {booking.paymentStatus}
            </span>
          </div>
          
          {booking.status !== 'cancelled' && booking.status !== 'completed' && (
            <button 
              onClick={() => onCancel(booking._id)}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Cancel Booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
