import { useState } from 'react';
import './GallerySection.css';

const galleryImages = [
  { src: '/images/resort_front.jpg', category: 'Restaurant' },
  { src: '/images/hero.png', category: 'Restaurant' },
  { src: '/images/fine_dining.png', category: 'Food' },
  { src: '/images/deluxe.png', category: 'Rooms' },
  { src: '/images/banquet.png', category: 'Banquet' },
  { src: '/images/family.png', category: 'Rooms' },
  { src: '/images/premium_suite.png', category: 'Rooms' },
  { src: '/images/room_service.png', category: 'Food' },
];

const categories = ['All', 'Restaurant', 'Food', 'Rooms', 'Banquet'];

const GallerySection = () => {
  const [filter, setFilter] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  const filteredImages = filter === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  return (
    <section id="gallery" className="section-padding gallery">
      <div className="container">
        <h2 className="section-title">Our Gallery</h2>
        <p className="section-subtitle">Take a visual tour of The Blue Haven's luxurious amenities and offerings.</p>

        <div className="gallery-filter">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="masonry-grid">
          {filteredImages.map((img, index) => (
            <div 
              key={index} 
              className="masonry-item"
              onClick={() => setLightboxImg(img.src)}
            >
              <img src={img.src} alt={`Gallery image of ${img.category}`} />
              <div className="masonry-overlay">
                <span>View</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxImg && (
        <div className="lightbox" onClick={() => setLightboxImg(null)}>
          <span className="lightbox-close">&times;</span>
          <img src={lightboxImg} alt="Enlarged view" />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
