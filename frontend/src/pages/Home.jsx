import { Link } from 'react-router-dom';
import { FaSearch, FaBed, FaConciergeBell, FaWifi } from 'react-icons/fa';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[600px] bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Experience Luxury & Comfort
            </h1>
            <p className="text-xl mb-8">
              Book your perfect stay at LuxuryStay Hotel. Premium rooms, exceptional service, unforgettable memories.
            </p>
            <Link to="/rooms" className="btn-secondary inline-flex items-center space-x-2">
              <FaSearch />
              <span>Explore Rooms</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition">
            <div className="bg-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              <FaBed />
            </div>
            <h3 className="text-2xl font-bold mb-4">Luxury Rooms</h3>
            <p className="text-gray-600">
              Spacious and elegantly designed rooms with modern amenities for your comfort.
            </p>
          </div>

          <div className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition">
            <div className="bg-secondary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              <FaConciergeBell />
            </div>
            <h3 className="text-2xl font-bold mb-4">24/7 Service</h3>
            <p className="text-gray-600">
              Round-the-clock concierge service to ensure your stay is perfect.
            </p>
          </div>

          <div className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition">
            <div className="bg-accent text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              <FaWifi />
            </div>
            <h3 className="text-2xl font-bold mb-4">Modern Amenities</h3>
            <p className="text-gray-600">
              High-speed WiFi, smart TVs, and all modern conveniences you need.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Book Your Stay?</h2>
          <p className="text-xl mb-8">Join thousands of satisfied guests who chose LuxuryStay</p>
          <Link to="/rooms" className="btn-secondary">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
