import { useState, useEffect } from 'react';
import { getRooms } from '../services/api';
import RoomCard from '../components/room/RoomCard';
import RoomFilter from '../components/room/RoomFilter';
import Loader from '../components/common/Loader';
import { showError } from '../utils/toast';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });

  const fetchRooms = async (filters = {}, page = 1) => {
    setLoading(true);
    try {
      const { data } = await getRooms({ ...filters, page, limit: 9 });
      setRooms(data.rooms);
      setPagination({ currentPage: data.currentPage, totalPages: data.totalPages });
    } catch (error) {
      showError('Failed to fetch rooms');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleFilter = (filters) => {
    fetchRooms(filters, 1);
  };

  const handlePageChange = (page) => {
    fetchRooms({}, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return <Loader />;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Our Rooms</h1>
      
      <RoomFilter onFilter={handleFilter} />

      {rooms.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-2xl text-gray-600">No rooms found</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <RoomCard key={room._id} room={room} />
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 mt-12">
              <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
                className="px-4 py-2 bg-primary text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              {[...Array(pagination.totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => handlePageChange(index + 1)}
                  className={`px-4 py-2 rounded-lg ${
                    pagination.currentPage === index + 1
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
              
              <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === pagination.totalPages}
                className="px-4 py-2 bg-primary text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Rooms;
