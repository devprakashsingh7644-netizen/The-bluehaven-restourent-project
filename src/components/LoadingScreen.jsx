import { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500); // 3.5 seconds to show the beautiful image animation

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className={`loading-screen ${!loading ? 'fade-out' : ''}`}>
      <div className="intro-image-container">
        <img src="/images/resort_front.jpg" alt="The Blue Heaven Resort" className="intro-image" />
        <div className="intro-overlay"></div>
      </div>
      
      <div className="loader-content">
        <h1 className="loader-logo">
          <span>The</span> Blue Haven
        </h1>
        <div className="loader-line-container">
          <div className="loader-line"></div>
        </div>
        <p className="loader-text">Loading luxury...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
