import './DiningSection.css';
import { FaUtensils, FaConciergeBell, FaUsers, FaGlassMartiniAlt } from 'react-icons/fa';

const diningExperiences = [
  {
    icon: <FaUtensils />,
    title: "Fine Dining",
    desc: "Experience delicious cuisine prepared by expert chefs in an elegant atmosphere.",
  },
  {
    icon: <FaConciergeBell />,
    title: "Room Service",
    desc: "Fresh, hot meals delivered directly to the comfort of your room, 24/7.",
  },
  {
    icon: <FaUsers />,
    title: "Family Restaurant",
    desc: "A warm and perfect environment for families, friends, and large gatherings.",
  },
  {
    icon: <FaGlassMartiniAlt />,
    title: "Catering",
    desc: "Professional catering services to make your events and celebrations unforgettable.",
  }
];

const DiningSection = () => {
  return (
    <section id="dining" className="section-padding dining">
      <div className="container">
        <h2 className="section-title">Dining Experience</h2>
        <p className="section-subtitle">Savor the extraordinary with our diverse and premium culinary offerings.</p>

        <div className="dining-grid">
          {diningExperiences.map((item, index) => (
            <div key={index} className="dining-card glass-card">
              <div className="dining-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiningSection;
