import './TestimonialsSection.css';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    name: "Aarav Sharma",
    review: "An absolutely stunning experience. The fine dining was out of this world, and the staff was incredibly hospitable. The Blue Haven truly lives up to its luxury name.",
    rating: 5
  },
  {
    name: "Priya Patel",
    review: "We hosted our corporate event at the Banquet Hall. Everything from the catering to the decor was top-notch. Highly recommend for any grand celebration.",
    rating: 5
  },
  {
    name: "Vikram Singh",
    review: "The premium suite was magnificent. The attention to detail in the room's design and the prompt room service made our stay unforgettable.",
    rating: 5
  }
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding testimonials">
      <div className="container">
        <h2 className="section-title">What Our Guests Say</h2>
        <p className="section-subtitle">Read about the luxurious experiences of our esteemed guests.</p>

        <div className="testimonials-grid">
          {testimonials.map((test, index) => (
            <div key={index} className="testimonial-card glass-card">
              <div className="stars">
                {[...Array(test.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="review-text">"{test.review}"</p>
              <h4 className="guest-name">- {test.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
