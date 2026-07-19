import { motion } from 'framer-motion';
import { ArrowRight, Code, Rocket, Shield } from 'lucide-react';
import Carousel from '../components/Carousel';
import { Link } from 'react-router-dom';

const Home = ({ setIsContactModalOpen }) => {
  const carouselImages = [
    {
      url: '/innovation_tech.png',
      title: 'Innovating the Digital Future',
      description: 'We build high-performance, dynamic websites tailored for modern businesses.',
    },
    {
      url: '/web_design_screens.png',
      title: 'Premium Web Design',
      description: 'Experience stunning UI/UX that captures your audience and drives growth.',
    },
    {
      url: '/business_growth.png',
      title: 'Empowering Growth',
      description: 'Our digital solutions are crafted to accelerate your business success.',
    },
  ];

  const features = [
    {
      icon: <Code size={24} />,
      title: 'Custom Web Solutions',
      description: 'Tailor-made dynamic websites that perfectly align with your brand identity and goals.',
    },
    {
      icon: <Rocket size={24} />,
      title: 'Seamless Deployment',
      description: 'We handle the complexities of hosting and deployment so you can focus on your business.',
    },
    {
      icon: <Shield size={24} />,
      title: 'Reliable Maintenance',
      description: 'Ongoing support and updates to keep your website secure, fast, and up-to-date.',
    },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="section hero-section" style={{ paddingTop: '120px' }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
            style={{ marginBottom: '60px' }}
          >
            <h1 style={{ fontSize: '3.5rem', marginBottom: '24px', color: 'var(--secondary)' }}>
              Empowering Ideas with <br/> <span className="text-gradient">Digital Innovation</span>
            </h1>
            <p className="section-subtitle">
              At DudexAI Innovations, we specialize in building, deploying, and maintaining dynamic websites that stand out. We also build our own products and shape the future through internships.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/services" className="btn btn-primary">
                Explore Services <ArrowRight size={18} />
              </Link>
              <Link to="/products" className="btn btn-outline">
                Our Products
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Carousel images={carouselImages} />
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="section" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">What We Do</h2>
            <p className="section-subtitle">Comprehensive digital solutions to elevate your online presence.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card"
              >
                <div className="card-icon">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ backgroundColor: 'var(--secondary)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', marginBottom: '24px', fontSize: '2.5rem' }}>Ready to start your digital journey?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 32px', color: 'rgba(255,255,255,0.8)' }}>
            Whether you need a new website, want to explore our products, or are looking for an internship opportunity.
          </p>
          <button className="btn btn-primary" style={{ backgroundColor: 'var(--primary)', border: 'none' }} onClick={() => setIsContactModalOpen(true)}>
            Get In Touch
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
