import './RoomsSection.css';
import { FaWifi, FaTv, FaParking, FaSnowflake, FaConciergeBell, FaBed } from 'react-icons/fa';

const rooms = [
  {
    title: "Deluxe Room",
    image: "/images/deluxe.png",
    price: "₹15,000",
    desc: "A perfect blend of luxury and comfort with modern amenities and an elegant city view.",
    amenities: [
      { icon: <FaSnowflake />, name: "AC" },
      { icon: <FaWifi />, name: "Free WiFi" },
      { icon: <FaTv />, name: "Smart TV" },
      { icon: <FaConciergeBell />, name: "Room Service" }
    ]
  },
  {
    title: "Premium Suite",
    image: "/images/premium_suite.png",
    price: "₹35,000",
    desc: "Our ultra-premium suite featuring a massive living space, panoramic views, and exclusive services.",
    amenities: [
      { icon: <FaSnowflake />, name: "AC" },
      { icon: <FaWifi />, name: "Free WiFi" },
      { icon: <FaBed />, name: "Premium Bedding" },
      { icon: <FaParking />, name: "Parking" }
    ]
  },
  {
    title: "Family Room",
    image: "/images/family.png",
    price: "₹25,000",
    desc: "Spacious and thoughtfully designed to comfortably accommodate families with multiple beds.",
    amenities: [
      { icon: <FaSnowflake />, name: "AC" },
      { icon: <FaWifi />, name: "Free WiFi" },
      { icon: <FaTv />, name: "Smart TV" },
      { icon: <FaConciergeBell />, name: "Room Service" }
    ]
  }
];

const RoomsSection = () => {
  return (
    <section id="rooms" className="section-padding rooms">
      <div className="container">
        <h2 className="section-title">Luxury Accommodations</h2>
        <p className="section-subtitle">Retreat into unparalleled comfort and elegance in our carefully curated rooms and suites.</p>

        <div className="rooms-grid">
          {rooms.map((room, index) => (
            <div key={index} className="room-card glass-card">
              <div className="room-image-wrapper">
                <img src={room.image} alt={room.title} className="room-image" />
                <div className="room-price">
                  <span>{room.price}</span> / night
                </div>
              </div>
              <div className="room-content">
                <h3>{room.title}</h3>
                <p>{room.desc}</p>
                <div className="room-amenities">
                  {room.amenities.map((amenity, i) => (
                    <div key={i} className="amenity">
                      {amenity.icon} <span>{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsSection;
