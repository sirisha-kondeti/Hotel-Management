import { useState } from 'react';

const RoomFilter = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    capacity: '',
    search: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleReset = () => {
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      capacity: '',
      search: ''
    });
    onFilter({});
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
      <h3 className="text-xl font-bold mb-4">Filter Rooms</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <input
          type="text"
          name="search"
          placeholder="Search rooms..."
          value={filters.search}
          onChange={handleChange}
          className="input-field"
        />
        
        <select name="category" value={filters.category} onChange={handleChange} className="input-field">
          <option value="">All Categories</option>
          <option value="Single">Single</option>
          <option value="Double">Double</option>
          <option value="Deluxe">Deluxe</option>
          <option value="Suite">Suite</option>
          <option value="Presidential">Presidential</option>
        </select>
        
        <input
          type="number"
          name="minPrice"
          placeholder="Min Price"
          value={filters.minPrice}
          onChange={handleChange}
          className="input-field"
        />
        
        <input
          type="number"
          name="maxPrice"
          placeholder="Max Price"
          value={filters.maxPrice}
          onChange={handleChange}
          className="input-field"
        />
        
        <input
          type="number"
          name="capacity"
          placeholder="Guests"
          value={filters.capacity}
          onChange={handleChange}
          className="input-field"
        />
        
        <div className="flex space-x-2">
          <button type="submit" className="btn-primary flex-1">Filter</button>
          <button type="button" onClick={handleReset} className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600">
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default RoomFilter;
