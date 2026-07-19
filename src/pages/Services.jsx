import { motion } from 'framer-motion';
import { Layout, Server, Wrench, CheckCircle } from 'lucide-react';
import './Services.css';

const Services = () => {
  const servicesList = [
    {
      icon: <Layout size={32} />,
      title: 'Website Building',
      desc: 'We craft dynamic, responsive, and visually stunning websites tailored to your brand. From concept to code, we ensure a premium user experience.',
      features: ['Custom UI/UX Design', 'Dynamic React & Vite Apps', 'Responsive & Mobile-First', 'SEO Optimized']
    },
    {
      icon: <Server size={32} />,
      title: 'Deployment & Hosting',
      desc: 'Seamless transition from development to live production. We handle the technical complexities to get your site online quickly and securely.',
      features: ['Cloud Infrastructure Setup', 'Domain Configuration', 'SSL & Security Implementation', 'Performance Tuning']
    },
    {
      icon: <Wrench size={32} />,
      title: 'Maintenance & Support',
      desc: 'Your website needs to evolve with your business. We provide ongoing support, updates, and maintenance to keep everything running smoothly.',
      features: ['Regular Content Updates', 'Security Patching', 'Uptime Monitoring', 'Technical Support']
    }
  ];

  return (
    <div className="services-page" style={{ paddingTop: '100px', paddingBottom: '80px' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: '60px' }}>
          <h1 className="section-title">Our Services</h1>
          <p className="section-subtitle">We provide end-to-end web solutions to help businesses thrive in the digital landscape.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {servicesList.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass service-card"
            >
              <div className="service-content">
                <div style={{ width: '64px', height: '64px', borderRadius: '16px', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                  {service.icon}
                </div>
                <h2 style={{ fontSize: '2rem', marginBottom: '16px', color: 'var(--secondary)' }}>{service.title}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '24px' }}>{service.desc}</p>
              </div>
              <div className="service-features">
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-4" style={{ fontSize: '1.1rem', fontWeight: '500' }}>
                      <CheckCircle className="text-primary" size={24} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
