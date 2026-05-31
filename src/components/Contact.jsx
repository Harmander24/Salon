import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2 className="section-title" style={{ left: 0, transform: 'none', textAlign: 'left' }}>Visit Our Lounge</h2>
            <p className="contact-desc">
              Experience the ultimate luxury. Book your appointment today and let us pamper you at Ludhiana's most premium salon.
            </p>
            
            <div className="info-item">
              <span className="icon">📍</span>
              <div>
                <h4>Location</h4>
                <p>2nd Floor, Suneet Tower, Rani Jhansi Rd,<br/> Civil Lines, Ludhiana, Punjab 141001</p>
              </div>
            </div>
            
            <div className="info-item">
              <span className="icon">📞</span>
              <div>
                <h4>Phone</h4>
                <p><a href="tel:08288800139">08288800139</a></p>
              </div>
            </div>
            
            <div className="info-item">
              <span className="icon">📸</span>
              <div>
                <h4>Instagram</h4>
                <p><a href="https://www.instagram.com/gracesalons" target="_blank" rel="noopener noreferrer">@gracesalons</a></p>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container glass">
            <h3>Send us a Message</h3>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Your Phone Number" required />
              </div>
              <div className="form-group">
                <select required defaultValue="">
                  <option value="" disabled>Select Service</option>
                  <option value="bridal">Bridal Makeup</option>
                  <option value="hair">Hair Treatment/Styling</option>
                  <option value="skin">Skin/Body Care</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <textarea placeholder="Message (Optional)" rows="4"></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Request Booking</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
