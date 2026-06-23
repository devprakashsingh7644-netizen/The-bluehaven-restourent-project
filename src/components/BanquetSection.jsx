import './BanquetSection.css';
import { FaHeart, FaBirthdayCake, FaBriefcase, FaRing, FaGlassCheers, FaUsers } from 'react-icons/fa';

const events = [
  { icon: <FaHeart />, name: "Wedding Functions" },
  { icon: <FaBirthdayCake />, name: "Birthday Parties" },
  { icon: <FaBriefcase />, name: "Corporate Events" },
  { icon: <FaRing />, name: "Engagement Ceremonies" },
  { icon: <FaGlassCheers />, name: "Anniversary Celebrations" }
];

const BanquetSection = () => {
  return (
    <section id="banquet" className="section-padding banquet">
      <div className="container">
        <div className="banquet-content-wrapper">
          <div className="banquet-text">
            <h2 className="section-title text-left">Celebrate Your Special Moments</h2>
            <p className="banquet-desc">
              Make your celebrations extraordinary with our premium banquet hall. Elegantly designed to host grand weddings, sophisticated corporate events, and intimate gatherings, offering a truly royal experience.
            </p>
            
            <div className="capacity-badge glass-card">
              <FaUsers className="capacity-icon" />
              <div>
                <h4>Hall Capacity</h4>
                <p>50 - 500 Guests</p>
              </div>
            </div>

            <ul className="events-list">
              {events.map((event, index) => (
                <li key={index}>
                  <span className="event-icon">{event.icon}</span>
                  {event.name}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="banquet-image-container">
            <div className="image-frame">
              <img src="/images/banquet.png" alt="Luxury Banquet Hall" className="banquet-image" />
              <div className="frame-border"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BanquetSection;
