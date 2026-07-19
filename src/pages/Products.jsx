import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Products = () => {
  const productsList = [
    {
      name: 'DudexAI',
      url: 'https://dudexai.com',
      domain: 'dudexai.com',
      desc: 'Our flagship AI-driven platform offering cutting-edge solutions and innovations.',
      color: '#A47C54'
    },
    {
      name: 'Snaxia',
      url: 'https://snaxia.in',
      domain: 'snaxia.in',
      desc: 'An innovative service bridging the gap between consumers and quality digital experiences.',
      color: '#C5A07A'
    }
  ];

  return (
    <div className="products-page" style={{ paddingTop: '100px', paddingBottom: '80px', minHeight: '80vh' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: '60px' }}>
          <h1 className="section-title">Our Products</h1>
          <p className="section-subtitle">Explore the innovative platforms developed and maintained by DudexAI Innovations.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          {productsList.map((product, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card"
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              <div style={{ height: '8px', width: '100%', backgroundColor: product.color, position: 'absolute', top: 0, left: 0 }} />
              <h2 style={{ fontSize: '2rem', marginTop: '16px', marginBottom: '8px' }}>{product.name}</h2>
              <a href={product.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: '600', marginBottom: '24px' }}>
                {product.domain} <ExternalLink size={16} />
              </a>
              <p style={{ color: 'var(--text-muted)' }}>{product.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
