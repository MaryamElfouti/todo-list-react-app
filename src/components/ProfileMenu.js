import React, { useState, useEffect, useRef } from 'react';
import profile from '../images/profile.jpeg';

function ProfileMenu() {

  const [showProfile, setShowProfile] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="profile-menu" ref={menuRef}>

      <button
        className="profile-button"
        onClick={() => setShowProfile(!showProfile)}
      >
        <img src={profile} alt="Profile" />
      </button>

      {showProfile && (
        <div className="profile-dropdown">

          <h3>Mon compte</h3>
          <p>Maryam</p>
          <p>maryam@gmail.com</p>

          <hr />

          <button>Paramètres</button>
          <button>Déconnexion</button>

        </div>
      )}

    </div>
  );
}

export default ProfileMenu;