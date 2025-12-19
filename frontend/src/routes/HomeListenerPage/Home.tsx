import { useState } from "react";
import "./Home.css";
import Sidebar from "../../components/Sidebar/Sidebar";
import MusicControl from "../../components/MusicControl/MusicControl";
import Playlist from "../../components/Playlist/Playlist";
import SearchHeader from "../../components/Search/Search";
import Navbar from "../../components/Header/Header";
import FooterHome from "../../components/Footer/FooterHome";
import Queue from "../../components/Queue/Queue";
import SongDetail from "../../components/SongDetail/SongDetail"; // Import the new SongDetail component

function HomePage() {
  const [currentPage, setCurrentPage] = useState("home");
  const [showQueue, setShowQueue] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  const toggleQueue = () => {
    setShowQueue(!showQueue);
  };
  const toggleDetail = () => {
    setShowDetail(!showDetail);
  };

  return (
    <div className={`home-page ${showQueue || showDetail ? "shrink" : ""}`}>
      <Sidebar setCurrentPage={setCurrentPage} />
      <div className="main">
        {currentPage === "home" ? <Navbar /> : <SearchHeader />}
        <Playlist />
        <FooterHome />
      </div>
      <div className="music-control">
        <MusicControl toggleQueue={toggleQueue} toggleDetail={toggleDetail} />
      </div>
      {showQueue && (
        <div className="queue-container">
          <Queue />
        </div>
      )}
      {showDetail && (
        <div className="song-detail-container">
          <SongDetail />
        </div>
      )}
    </div>
  );
}

export default HomePage;
