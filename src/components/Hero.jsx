import './Hero.css';
import heroImage from '../assets/hero_salon_1780215546533.png';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div 
        className="hero-background" 
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>
      <div className="container hero-content">
        <h1 className="fade-in-up">
          Discover True Elegance at <br />
          <span className="text-gold">Makeover Lounge by GRACE</span>
        </h1>
        <p className="fade-in-up delay-1">
          Ludhiana’s premier unisex salon offering bespoke beauty, bridal makeup, and luxury hair care.
        </p>
        <div className="hero-actions fade-in-up delay-2">
          <a href="#services" className="btn">Explore Services</a>
          <a href="tel:08288800139" className="btn btn-primary">Book Appointment</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
