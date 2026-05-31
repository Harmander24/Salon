import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2 className="logo" style={{ color: '#fff' }}>
              GRACE <span style={{ color: 'var(--color-accent-gold)' }}>Makeover Lounge</span>
            </h2>
            <p>Redefining luxury and beauty in Ludhiana.</p>
          </div>
          
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#testimonials">Reviews</a></li>
            </ul>
          </div>
          
          <div className="footer-social">
            <h3>Connect</h3>
            <a href="https://www.instagram.com/gracesalons" target="_blank" rel="noopener noreferrer" className="social-link">Instagram</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Makeover Lounge by GRACE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
