import { useState } from "react";
import { Link } from "react-router-dom"; // if using react-router

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="shadow-md bg-white">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          {/* <img
            src="/logo.png" // replace with your logo path
            alt="Logo"
            className="h-10"
          /> */}
          <div>
            <h1 className="font-bold text-green-600 text-2xl">M S D</h1>
            <p className="text-xs text-gray-500">Maa Sidhhidatri Enterprises</p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8 text-gray-600 font-medium">
          <Link to="/" className="hover:text-green-600">Home</Link>
          <Link to="/about" className="hover:text-green-600">About us</Link>
          <Link to="/services" className="hover:text-green-600">Services</Link>
          <Link to="/pricing" className="hover:text-green-600">Pricing List</Link>
        </nav>

        {/* Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            to="/login"
            className="px-4 py-2 border border-green-900 text-green-900 rounded-full hover:bg-green-50"
          >
            Login/Signup
          </Link>
          <Link
            to="/order"
            className="px-4 py-2 bg-green-900 text-white rounded-full shadow hover:bg-green-800"
          >
            Order Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <nav className="flex flex-col p-4 space-y-4 text-gray-700">
            <Link to="/" className="hover:text-green-600">Home</Link>
            <Link to="/about" className="hover:text-green-600">About us</Link>
            <Link to="/services" className="hover:text-green-600">Services</Link>
            <Link to="/pricing" className="hover:text-green-600">Pricing List</Link>
            <Link
              to="/login"
              className="px-4 py-2 border border-green-900 text-green-900 rounded-full text-center"
            >
              Login/Signup
            </Link>
            <Link
              to="/franchise"
              className="px-4 py-2 bg-green-900 text-white rounded-full text-center"
            >
              Franchise
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
