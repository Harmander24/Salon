import './Testimonials.css';

const reviews = [
  {
    id: 1,
    name: 'Priya Sharma',
    text: 'Absolutely amazing experience! The bridal makeup was exactly what I dreamed of. The staff is highly professional and the salon is incredibly luxurious.',
    rating: 5
  },
  {
    id: 2,
    name: 'Neha Gupta',
    text: 'Got a cysteine treatment done here. My hair has never felt so smooth and healthy. Worth every penny. Highly recommended!',
    rating: 5
  },
  {
    id: 3,
    name: 'Amanpreet Kaur',
    text: 'The best salon in Ludhiana. The vibe is so relaxing and premium. The makeup artists truly know their art. 5 stars all the way!',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials section-padding">
      <div className="container">
        <h2 className="section-title">What Our Clients Say</h2>
        <div className="reviews-summary">
          <div className="stars">★★★★★</div>
          <p><strong>565</strong> All 5-Star Reviews</p>
        </div>
        
        <div className="testimonials-grid">
          {reviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="review-stars">
                {'★'.repeat(review.rating)}
              </div>
              <p className="review-text">"{review.text}"</p>
              <h4 className="review-name">- {review.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
