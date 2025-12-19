import "./Libary.css";
import {IoSearch, IoEllipsisHorizontal } from "react-icons/io5";
import Privacy from "../Privacy/Privacy";
import StackIcon from "../../assets/stack.png";
import ArrowIcon from "../../assets/arrow.png";
import PlusIcon from "../../assets/plus.png";

function Libary() {
  return (
    <div className="sidebar-container">
      <div className="sidebar-header">
        <div className="sidebar-item-content">
          <img className="sidebar-library-img" src={StackIcon} alt="" />
          <p className="font-bold">Your Library</p>
        </div>
        <div className="sidebar-icons">
          <img className="sidebar-icons-img" src={PlusIcon} alt="" />
          <img className="sidebar-icons-img" src={ArrowIcon} alt="" />
        </div>
      </div>
      <div className="sidebar-tabs">
        <button className="sidebar-tab">Playlists</button>
        <button className="sidebar-tab">Artists</button>
        <button className="sidebar-tab">Albums</button>
        <button className="sidebar-tab">Podcasts & Shows</button>
      </div>
      <div className="sidebar-search">
        <IoSearch className="sidebar-search-icon" />
        <input type="text" placeholder="Search" className="sidebar-search-input" />
        <IoEllipsisHorizontal className="sidebar-search-icon" />
      </div>
      <div className="sidebar-scroll">
        <div className="create-playlist">
          <h4>Create Your First Playlist</h4>
          <p>It's easy, we will help you</p>
          <button className="sidebar-button">Create Playlist</button>
        </div>
        {/* Add list items here */}
      </div>
      <Privacy />
    </div>
  );
}

export default Libary;