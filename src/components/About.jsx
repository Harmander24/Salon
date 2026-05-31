import './About.css';
import bridalImage from '../assets/bridal_makeup_1780215566825.png';
import hairImage from '../assets/hair_styling_1780215582466.png';

const About = () => {
  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <h2 className="section-title">The Grace Experience</h2>
        
        <div className="about-grid">
          <div className="about-text">
            <h3>Redefining Beauty in Ludhiana</h3>
            <p>
              Welcome to <strong>Makeover Lounge by GRACE</strong>, a sanctuary of beauty and luxury located in the heart of Civil Lines, Ludhiana. We believe that beauty is an art, and our expert stylists and makeup artists are the master artists.
            </p>
            <p>
              Whether you are preparing for your special day with our signature bridal makeup, or looking for an advanced hair treatment to revitalize your look, we provide bespoke services tailored to your unique style. 
            </p>
            <div className="stats">
              <div className="stat-item">
                <h4>565+</h4>
                <p>5-Star Reviews</p>
              </div>
              <div className="stat-item">
                <h4>Premium</h4>
                <p>Products</p>
              </div>
              <div className="stat-item">
                <h4>Expert</h4>
                <p>Stylists</p>
              </div>
            </div>
          </div>
          
          <div className="about-images">
            <img src={bridalImage} alt="Bridal Makeup" className="img-main glass" />
            <img src={hairImage} alt="Hair Styling" className="img-secondary glass" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
