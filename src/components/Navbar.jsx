import React, { useState } from 'react';
import { Menu, X, UserCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

function Navbar({ isLoggedIn, onLogout, user }) { // 'user' prop sudah diterima
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsProfileDropdownOpen(false);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white w-full shadow-md fixed top-0 left-0 z-90">
      <div className="py-6 px-4 md:py-6 md:px-12 container mx-auto">
        <div className="flex justify-between items-center">
          <h1 className="font-semibold text-2xl text-[#0578FF] font-Montserrat">
            Metro<span className="text-[#202020] font-semibold text-2xl font-Montserrat">Rail</span>
          </h1>

          {/* Tombol Hamburger untuk Mobile */}
          <button onClick={toggleMenu} className="md:hidden text-[#404040]">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Menu Navigasi untuk Desktop */}
          <div className="hidden md:flex gap-11 items-center">
            <Link to="/my-booking" className="text-[#404040] font-medium text-sm font-Montserrat">
              My Booking
            </Link>
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={toggleProfileDropdown}
                  className="flex items-center gap-2 text-[#404040] font-medium font-Montserrat text-sm"
                >
                  <UserCircle size={24} />
                  <span>{user?.name || 'My Account'}</span>
                </button>

                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1">
                    <button
                      onClick={onLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100 font-Montserrat"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="text-[#0578FF] font-medium text-sm font-Montserrat">
                Sign In
              </Link>
            )}
          </div>
        </div>

        {/* Menu Dropdown untuk Mobile */}
        {isMenuOpen && (
          <div className="flex flex-col gap-4 mt-5 md:hidden">
            <Link
              to="/my-booking"
              className="text-left text-[#404040] font-medium text-sm py-2 px-4 hover:bg-gray-100 rounded-md font-Montserrat"
            >
              My Booking
            </Link>
            {isLoggedIn ? (
              <>
                <div className="text-left text-[#404040] font-medium text-sm py-2 px-4 flex items-center gap-2 font-Montserrat">
                  <UserCircle size={24} />
                  <span>{user?.name || 'My Account'}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="text-left text-red-500 font-medium text-sm py-2 px-4 hover:bg-gray-100 rounded-md font-Montserrat"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="text-left text-[#0578FF] font-medium text-sm py-2 px-4 hover:bg-gray-100 rounded-md font-Montserrat"
              >
                Sign In
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
