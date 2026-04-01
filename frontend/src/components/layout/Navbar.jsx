import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaHotel, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { showSuccess } from '../../utils/toast';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    showSuccess('Logged out successfully');
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-primary">
            <FaHotel />
            <span>LuxuryStay</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary transition">Home</Link>
            <Link to="/rooms" className="text-gray-700 hover:text-primary transition">Rooms</Link>
            
            {isAuthenticated ? (
              <>
                <Link to={isAdmin ? "/admin/dashboard" : "/dashboard"} className="text-gray-700 hover:text-primary transition">
                  Dashboard
                </Link>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <FaUser className="text-primary" />
                    <span className="text-gray-700">{user?.name}</span>
                  </div>
                  <button onClick={handleLogout} className="flex items-center space-x-1 text-red-600 hover:text-red-700">
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary transition">Login</Link>
                <Link to="/register" className="btn-primary">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
