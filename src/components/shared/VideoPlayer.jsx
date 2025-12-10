import React from "react";

const VideoPlayer = ({ src }) => {
  return (
    <div className="video-container">
      <video 
        className="video-element"
        src={src}
        controls
      />
    </div>
  );
};

export default VideoPlayer;
