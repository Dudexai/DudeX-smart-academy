import { motion } from 'framer-motion';
import { BookOpen, Users, Star, Send } from 'lucide-react';
import { useState } from 'react';
import InternshipModal from '../components/InternshipModal';

const Internships = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="internships-page" style={{ paddingTop: '100px', paddingBottom: '80px' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: '60px' }}>
          <h1 className="section-title">Join Our Internship Program</h1>
          <p className="section-subtitle">Kickstart your career by working on real-world projects with the DudexAI Innovations team.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', marginBottom: '80px' }}>
          <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="card-icon"><BookOpen size={24} /></div>
            <h3>Real-World Experience</h3>
            <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>Work on actual products like dudexai.com and client websites. Learn modern web technologies in a professional environment.</p>
          </motion.div>
          <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="card-icon"><Users size={24} /></div>
            <h3>Mentorship</h3>
            <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>Get guided by experienced developers. We believe in nurturing talent and providing the support you need to grow.</p>
          </motion.div>
          <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <div className="card-icon"><Star size={24} /></div>
            <h3>Career Growth</h3>
            <p style={{ marginTop: '16px', color: 'var(--text-muted)' }}>Outstanding interns often receive full-time offers or strong recommendations. Build a portfolio that stands out.</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass text-center"
          style={{ padding: '60px 24px', borderRadius: '24px', maxWidth: '800px', margin: '0 auto' }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', color: 'var(--secondary)' }}>Ready to Apply?</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
            We offer both offline and online internships in Artificial Intelligence, Machine Learning, Data Science, Web Development, App Development, and many more domains.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
            Join thousands of students who have transformed their careers through our comprehensive internship programs, designed to provide practical skills and real-world experience.
          </p>
          <button onClick={() => setIsModalOpen(true)} className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '16px 32px', border: 'none' }}>
            Apply Now <Send size={20} />
          </button>
          <p style={{ marginTop: '16px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Email: team@dudexai.com</p>
        </motion.div>
      </div>
      <InternshipModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Internships;
