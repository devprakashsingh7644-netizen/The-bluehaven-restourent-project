import './AboutSection.css';
import { FaUtensils, FaBed, FaGlassCheers, FaConciergeBell, FaChild, FaStar } from 'react-icons/fa';

const features = [
  { icon: <FaStar />, title: "Premium Hospitality", desc: "World-class service tailored for you." },
  { icon: <FaUtensils />, title: "Multi-Cuisine", desc: "Authentic and international flavors." },
  { icon: <FaBed />, title: "Luxury Rooms", desc: "Comfort and elegance combined." },
  { icon: <FaGlassCheers />, title: "Wedding Banquets", desc: "Perfect venues for your special days." },
  { icon: <FaConciergeBell />, title: "Room Service", desc: "24/7 in-room dining experience." },
  { icon: <FaChild />, title: "Family Friendly", desc: "Activities and spaces for all ages." }
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding about">
      <div className="container">
        <h2 className="section-title">Welcome To The Blue Haven</h2>
        <p className="section-subtitle">
          The Blue Haven combines exquisite dining, luxury accommodations and elegant event spaces to create unforgettable experiences for families, travelers and celebrations.
        </p>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card glass-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
