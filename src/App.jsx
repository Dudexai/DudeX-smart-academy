import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Products from './pages/Products';
import Internships from './pages/Internships';
import ContactModal from './components/ContactModal';
import ScrollToTop from './components/ScrollToTop';
import { useState } from 'react';

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar setIsContactModalOpen={setIsContactModalOpen} />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home setIsContactModalOpen={setIsContactModalOpen} />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/internships" element={<Internships />} />
          </Routes>
        </main>
        <Footer setIsContactModalOpen={setIsContactModalOpen} />
      </div>
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </Router>
  );
}

export default App;
