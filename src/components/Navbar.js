import React from 'react';
import ProfileMenu from './ProfileMenu';

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <h2>To-Do App</h2>
      </div>

      <div className="navbar-right">

        <button
          className="theme-button"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        <ProfileMenu />

      </div>

    </nav>
  );
}

export default Navbar;