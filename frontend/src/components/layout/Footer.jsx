import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">LuxuryStay</h3>
            <p className="text-gray-400">Experience luxury and comfort in our premium hotel rooms.</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="/rooms" className="text-gray-400 hover:text-white transition">Rooms</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-white transition">About Us</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li>123 Hotel Street, City</li>
              <li>Phone: +1 234 567 8900</li>
              <li>Email: info@luxurystay.com</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition text-2xl"><FaFacebook /></a>
              <a href="#" className="text-gray-400 hover:text-white transition text-2xl"><FaTwitter /></a>
              <a href="#" className="text-gray-400 hover:text-white transition text-2xl"><FaInstagram /></a>
              <a href="#" className="text-gray-400 hover:text-white transition text-2xl"><FaLinkedin /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 LuxuryStay Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
