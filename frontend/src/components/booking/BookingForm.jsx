import { useState } from 'react';
import { format } from 'date-fns';

const BookingForm = ({ room, onSubmit, onClose }) => {
  const today = format(new Date(), 'yyyy-MM-dd');
  const [formData, setFormData] = useState({
    checkInDate: today,
    checkOutDate: '',
    numberOfGuests: 1,
    specialRequests: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateTotal = () => {
    if (formData.checkInDate && formData.checkOutDate) {
      const days = Math.ceil(
        (new Date(formData.checkOutDate) - new Date(formData.checkInDate)) / (1000 * 60 * 60 * 24)
      );
      return days > 0 ? days * room.price : 0;
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-gray-700 font-semibold mb-2">Check-in Date</label>
        <input
          type="date"
          name="checkInDate"
          value={formData.checkInDate}
          onChange={handleChange}
          min={today}
          required
          className="input-field"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-2">Check-out Date</label>
        <input
          type="date"
          name="checkOutDate"
          value={formData.checkOutDate}
          onChange={handleChange}
          min={formData.checkInDate || today}
          required
          className="input-field"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-2">Number of Guests</label>
        <input
          type="number"
          name="numberOfGuests"
          value={formData.numberOfGuests}
          onChange={handleChange}
          min="1"
          max={room.capacity}
          required
          className="input-field"
        />
        <p className="text-sm text-gray-500 mt-1">Maximum capacity: {room.capacity} guests</p>
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-2">Special Requests (Optional)</label>
        <textarea
          name="specialRequests"
          value={formData.specialRequests}
          onChange={handleChange}
          rows="3"
          className="input-field"
          placeholder="Any special requirements..."
        />
      </div>

      {calculateTotal() > 0 && (
        <div className="bg-gray-100 p-4 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-semibold">Total Price:</span>
            <span className="text-2xl font-bold text-primary">${calculateTotal()}</span>
          </div>
        </div>
      )}

      <div className="flex space-x-4">
        <button type="submit" className="btn-primary flex-1">
          Proceed to Payment
        </button>
        <button type="button" onClick={onClose} className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 flex-1">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default BookingForm;
