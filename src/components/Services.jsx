import './Services.css';

const services = [
  {
    id: 1,
    title: 'Bridal Makeup',
    description: 'Bespoke bridal looks tailored to enhance your natural beauty for your special day. Includes pre-wedding consultations.',
    icon: '✨'
  },
  {
    id: 2,
    title: 'Party Makeup',
    description: 'Glamorous and flawless makeup for evening events, parties, and special occasions.',
    icon: '💄'
  },
  {
    id: 3,
    title: 'Hair Styling & Treatments',
    description: 'From classic cuts and coloring to advanced Cysteine and keratin treatments for silky, smooth hair.',
    icon: '✂️'
  },
  {
    id: 4,
    title: 'Skin & Body Care',
    description: 'Rejuvenating facials, spa treatments, and premium skin therapies for a radiant, youthful glow.',
    icon: '🧖‍♀️'
  }
];

const Services = () => {
  return (
    <section id="services" className="services section-padding">
      <div className="container">
        <h2 className="section-title">Our Premium Services</h2>
        
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="tel:08288800139" className="service-link">Book Now &rarr;</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
