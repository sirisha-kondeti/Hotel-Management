import { useState, useEffect } from 'react';
import { getUserBookings, cancelBooking, getProfile, updateProfile } from '../services/api';
import { useAuth } from '../context/AuthContext';
import BookingCard from '../components/booking/BookingCard';
import Loader from '../components/common/Loader';
import { showSuccess, showError } from '../utils/toast';
import { FaUser, FaCalendarAlt } from 'react-icons/fa';

const UserDashboard = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await getUserBookings();
      setBookings(data);
    } catch (error) {
      showError('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      await cancelBooking(bookingId);
      showSuccess('Booking cancelled successfully');
      fetchBookings();
    } catch (error) {
      showError('Failed to cancel booking');
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await updateProfile(profileData);
      updateUser(data);
      showSuccess('Profile updated successfully');
    } catch (error) {
      showError('Failed to update profile');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">My Dashboard</h1>

      <div className="flex space-x-4 mb-8">
        <button
          onClick={() => setActiveTab('bookings')}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'bookings' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          <FaCalendarAlt />
          <span>My Bookings</span>
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === 'profile' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          <FaUser />
          <span>Profile</span>
        </button>
      </div>

      {activeTab === 'bookings' && (
        <div>
          {bookings.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl shadow-lg">
              <p className="text-2xl text-gray-600">No bookings yet</p>
              <a href="/rooms" className="btn-primary mt-4 inline-block">
                Browse Rooms
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {bookings.map((booking) => (
                <BookingCard key={booking._id} booking={booking} onCancel={handleCancelBooking} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="max-w-2xl bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Update Profile</h2>
          <form onSubmit={handleProfileUpdate} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Name</label>
              <input
                type="text"
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Phone</label>
              <input
                type="tel"
                value={profileData.phone}
                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                className="input-field"
              />
            </div>

            <button type="submit" className="btn-primary">
              Update Profile
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
