import { useState } from 'react';
import './MenuSection.css';

const menuData = {
  Beverages: [
    { name: 'Tea', price: '₹30' },
    { name: 'Coffee', price: '₹40' },
    { name: 'Cold Coffee', price: '₹70' },
    { name: 'Jal Jeera', price: '₹20' },
    { name: 'Lemon Soda', price: '₹35' },
    { name: 'Lassi Sweet & Salt', price: '₹60' },
    { name: 'Milk', price: '₹40' },
    { name: 'Cold Drink Masaladar', price: '₹35' },
    { name: 'Cold Drink (Glass)', price: '₹25' },
    { name: 'Cold Coffee with Ice Cream', price: '₹70' },
    { name: 'Milk Shake with Ice Cream', price: '₹50' },
    { name: 'Lemon Tea', price: '₹20' },
    { name: 'Mineral Water', price: '₹20' },
  ],
  Breakfast: [
    { name: 'Butter Toast', price: '₹50' },
    { name: 'French Toast', price: '₹65' },
    { name: 'Jam Toast', price: '₹50' },
    { name: 'Veg Sandwich', price: '₹50' },
    { name: 'Cheese Sandwich', price: '₹100' },
    { name: 'Egg Sandwich', price: '₹65' },
    { name: 'Omelet', price: '₹40' },
    { name: 'Masala Omelet', price: '₹50' },
    { name: 'Cheese Omelet', price: '₹70' },
    { name: 'Club Sandwich Veg', price: '₹85' },
    { name: 'Club Sandwich Non-Veg', price: '₹95' },
    { name: 'Puri Bhaji', price: '₹90' },
    { name: 'Chola Bhatura', price: '₹100' },
  ],
  Starters: [
    { name: 'Veg Cutlet', price: '₹130' },
    { name: 'Paneer Pakora', price: '₹150' },
    { name: 'Veg Pakora', price: '₹120' },
    { name: 'Finger Chips', price: '₹120' },
    { name: 'Egg Pakora', price: '₹150' },
    { name: 'Chicken Pakora', price: '₹190' },
    { name: 'Chicken Cutlet', price: '₹185' },
    { name: 'Veg Sizzler', price: '₹270' },
    { name: 'Chicken Sizzler', price: '₹320' },
    { name: 'Cheese Ball', price: '₹150' },
  ],
  'Tandoor Veg': [
    { name: 'Paneer Tikka', price: '₹200' },
    { name: 'Paneer Seekh Kabab', price: '₹210' },
    { name: 'Veg Seekh Kabab', price: '₹200' },
    { name: 'Haryali Seekh Kabab', price: '₹150' },
    { name: 'Tandoori Mushroom', price: '₹200' },
    { name: 'Tandoori Aloo', price: '₹150' },
    { name: 'Paneer Achari Tikka', price: '₹250' },
  ],
  'Tandoor Non-Veg': [
    { name: 'Chicken Tikka', price: '₹230' },
    { name: 'Chicken Tikka Masala', price: '₹250' },
    { name: 'Tandoori Chicken Half', price: '₹250' },
    { name: 'Tandoori Chicken Full', price: '₹400' },
    { name: 'Chicken Leg Kabab', price: '₹250' },
    { name: 'Chicken Ginger Kabab', price: '₹250' },
    { name: 'Chicken Seekh Kabab', price: '₹250' },
    { name: 'Chicken Reshmi Kabab', price: '₹220' },
    { name: 'Mutton Seekh Kabab', price: '₹300' },
  ],
  'Chicken Specials': [
    { name: 'Chicken Butter Masala', price: '₹300' },
    { name: 'Chicken Mughlai', price: '₹300' },
    { name: 'Chicken Kadhai', price: '₹260' },
    { name: 'Chicken Handi', price: '₹280' },
    { name: 'Chicken Fry Dry', price: '₹250' },
    { name: 'Chicken Fry Gravy', price: '₹280' },
    { name: 'Chicken Tikka Butter Masala', price: '₹300' },
    { name: 'Chicken Stew', price: '₹295' },
    { name: 'Chicken Lababdar', price: '₹250' },
    { name: 'Chicken Hyderabadi', price: '₹250' },
    { name: 'Home Style Chicken Curry', price: '₹220' },
  ],
  'Mutton Specials': [
    { name: 'Mutton Resort Special', price: '₹650' },
    { name: 'Mutton Special', price: '₹400' },
    { name: 'Mutton Dehati', price: '₹390' },
    { name: 'Mutton Stew', price: '₹400' },
    { name: 'Mutton Rara', price: '₹450' },
    { name: 'Mutton Saga', price: '₹400' },
  ]
};

const categories = Object.keys(menuData);

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section id="menu" className="section-padding digital-menu">
      <div className="container">
        <h2 className="section-title">The Blue Haven Menu</h2>
        <p className="section-subtitle">Discover our wide array of premium dishes, crafted with the finest ingredients.</p>

        <div className="menu-filter">
          {categories.map((cat) => (
            <button 
              key={cat} 
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="menu-items glass-card">
          <div className="menu-grid">
            {menuData[activeCategory].map((item, index) => (
              <div key={index} className="menu-item">
                <div className="menu-item-info">
                  <h4>{item.name}</h4>
                  <div className="menu-dots"></div>
                  <span className="menu-price">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
