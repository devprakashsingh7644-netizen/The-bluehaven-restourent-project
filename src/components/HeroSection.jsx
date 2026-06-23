import './HeroSection.css';

const HeroSection = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>

      <div className="hero-content container text-center">
        <div className="hero-text-panel">
          <h1 className="hero-title">
            <span className="welcome-text">WELCOME TO</span>
            <br />
            THE BLUE HAVEN
          </h1>
          <p className="hero-subtitle">
            <span className="subtitle-highlight">Luxury Dining &bull; Premium Rooms &bull; Grand Banquets</span>
          </p>
          <div className="hero-buttons">
            <a href="#menu" className="btn btn-glass">Explore Menu</a>
            <a href="#contact" className="btn btn-glass">Reserve Table</a>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse"></div>
        <p>Scroll to Explore</p>
      </div>

      <div className="particles">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 5 + 5}s`,
            animationDelay: `${Math.random() * 5}s`
          }}></div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
