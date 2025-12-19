import React from 'react';
import '../FooterAuth/Footer.css';
import logo from '../../assets/logo.png';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="logo-container">
        <img src={logo} alt="Logo" className="logo" />
        <h1>NJotify</h1>
      </div>
      <div className="footer-links">
        <a href="/terms">Hukum</a>
        <a href="/security">Pusat Keamanan dan Privasi</a>
        <a href="/privacy">Kebijakan Privasi</a>
        <a href="/cookies">Cookie</a>
        <a href="/ads">Tentang Iklan</a>
        <a href="/accessibility">Aksesibilitas</a>
        <a>© {new Date().getFullYear()} Njotify ED</a>
      </div>
    </footer>
  );
};

export default Footer;
