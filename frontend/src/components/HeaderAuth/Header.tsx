import React from 'react';
import '../HeaderAuth/Header.css';
import logo from '../../assets/logo.png';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="logo-container">
        <img src={logo} alt="Logo" className="logo" />
        <h2>NJotify</h2>
      </div>
    </header>
  );
};

export default Header;