import React, { useEffect, useState } from "react";

const API_KEY = 'AIzaSyCkmsqLZEOdYuLiuuc4K2LDFQg5llKbHUE'; // YouTube Data API v3 key
const CHANNEL_ID = 'UCOmxSnJj4JDTpfEehk0TNEA'; // AnthemTravel channel ID
const MAX_RESULTS = 5;

function Speakers() {
  const [videos, setVideos] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=${MAX_RESULTS}`
        );
        const data = await res.json();
        setVideos(data.items.filter(item => item.id.videoId));
      } catch {
        setVideos([]);
      }
    };
    fetchVideos();
  }, []);

  useEffect(() => {
    if (videos.length > 1) {
      const interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % videos.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [videos]);

  const handleHover = (index) => {
    setActiveIndex(index);
  };

  if (!videos.length) return <div>Loading videos...</div>;

  return (
    <div className="speakers-section">
      <div className="container">
        <div>
      
          <h3>Video Testimonials</h3>
          <p>
            Experience powerful insights from industry leaders with inspiring
            keynotes and expert speakers. Elevate your <br /> knowledge with
            thought-provoking discussions and innovative ideas.
          </p>
        </div>
        <div className="speakers-container" style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap', marginTop: 32 }}>
          {videos.map((video, index) => (
            <div
              key={video.id.videoId}
              className={`speaker-card${index === activeIndex ? ' active' : ''}`}
              onMouseEnter={() => handleHover(index)}
              style={{ cursor: 'pointer', width: 240, position: 'relative' }}
            >
              <div
                onClick={() => window.open(`https://www.youtube.com/watch?v=${video.id.videoId}`, '_blank')}
                style={{ position: 'relative' }}
              >
                <img
                  src={video.snippet.thumbnails.high?.url || video.snippet.thumbnails.default.url}
                  alt={video.snippet.title}
                  style={{ width: '100%', height: '100%', borderRadius: 12, objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'rgba(0,0,0,0.6)',
                    borderRadius: '50%',
                    width: 48,
                    height: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="20" fill="#fff" fillOpacity="0.85" />
                    <polygon points="16,13 29,20 16,27" fill="#e53935" />
                  </svg>
                </span>
              <div className="speaker-info" style={{ marginTop: 12, textAlign: 'center' }}>
                <h4 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{video.snippet.title}</h4>
              </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Speakers;
