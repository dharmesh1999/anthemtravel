import React, { useEffect, useState } from 'react';

const API_KEY = 'AIzaSyCkmsqLZEOdYuLiuuc4K2LDFQg5llKbHUE'; // Replace with your YouTube Data API v3 key
const CHANNEL_ID = 'UCOmxSnJj4JDTpfEehk0TNEA'; // AnthemTravel channel ID
const MAX_RESULTS = 4;

const YouTubeCarousel = () => {
  const [videos, setVideos] = useState([]);
  const [current, setCurrent] = useState(0);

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

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };
  const nextSlide = () => {
    setCurrent((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  if (!videos.length) return <div>Loading videos...</div>;

  return (
    <div className="youtube-carousel">
      <button onClick={prevSlide}>&lt;</button>
      <div className="carousel-video">
        <div
          className="youtube-thumb-wrapper"
          style={{ position: 'relative', cursor: 'pointer', width: 360, height: 215 }}
          onClick={() => window.open(`https://www.youtube.com/watch?v=${videos[current].id.videoId}`, '_blank')}
        >
          <img
            src={videos[current].snippet.thumbnails.high?.url || videos[current].snippet.thumbnails.default.url}
            alt={videos[current].snippet.title}
            width={360}
            height={215}
            style={{ borderRadius: 8, objectFit: 'cover', width: '100%', height: '100%' }}
          />
          <span
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              background: 'rgba(0,0,0,0.6)',
              borderRadius: '50%',
              width: 64,
              height: 64,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2
            }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="20" fill="#fff" fillOpacity="0.85" />
              <polygon points="16,13 29,20 16,27" fill="#e53935" />
            </svg>
          </span>
        </div>
        <p>{videos[current].snippet.title}</p>
      </div>
      <button onClick={nextSlide}>&gt;</button>
    </div>
  );
};

export default YouTubeCarousel;
