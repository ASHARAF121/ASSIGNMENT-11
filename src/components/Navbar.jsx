
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4">
      <ul className="flex gap-6">
        <li>
          <Link to="/" className="text-white font-semibold hover:underline">
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" className="text-white font-semibold hover:underline">
            About
          </Link>
        </li>
        <li>
          <Link to="/users" className="text-white font-semibold hover:underline">
            Users
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
