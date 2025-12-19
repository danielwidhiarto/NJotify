import React, { useState } from "react";
import LeftArrowIcon from "../../assets/left_arrow.png";
import RightArrowIcon from "../../assets/right_arrow.png";
import "./Header.css";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <>
      <div className="navbar-container">
        <div className="navbar-left">
          <img className="icon" src={LeftArrowIcon} alt="" />
          <img className="icon" src={RightArrowIcon} alt="" />
        </div>
        <div className="navbar-right">
          <div className="user-icon" onClick={toggleDropdown}>
            ED
            {showDropdown && (
              <div className="dropdown-menu">
                <ul>
                  <li><Link to ="/account-profile">View Profile</Link></li>
                  <li><Link to ="/settings">Account</Link></li>
                  <li><Link to = "/" > Log Out </Link></li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="navbar-secondary">
        <p className="all">All</p>
        <p className="music">Music</p>
        <p className="podcast">Podcast</p>
      </div>
    </>
  );
};

export default Header;