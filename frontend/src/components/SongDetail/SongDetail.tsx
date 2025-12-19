import React from 'react';
import './SongDetail.css';

const SongDetail = () => {
    return (
        <div className="song-detail-container">
            <h2 className="song-title">Song Detail</h2>
            <div className="track-detail">
                <img src="path/to/sparkle-movie-ver.jpg" alt="Sparkle - movie ver." className="album-cover" />
                <div className="track-info">
                    <span className="track-name">Sparkle - movie ver.</span>
                    <span className="artist-name">RADWIMPS</span>
                </div>
            </div>
            <div className="artist-info">
                <h3>About the Artist</h3>
                <p>Formed in 2001, Japanese 4-piece band Radwimps made their major label debut in 2005...</p>
            </div>
            <div className="credits">
                <h4>Credits</h4>
                <p>Main Artist: RADWIMPS</p>
                <p>Composer, Lyricist: Yojiro Noda</p>
            </div>
        </div>
    );
};

export default SongDetail;
