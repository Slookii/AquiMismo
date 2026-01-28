import React from 'react';
import Hero from './components/Hero';
import MapBubbles from './components/MapBubbles';
import SmartMarket from './components/SmartMarket';
import InstallGuide from './components/InstallGuide';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

const App: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = React.useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-primary selection:text-white bg-white">
      {/* Navbar / Logo Area */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-white/80 border-b border-gray-100">
        <div className="text-2xl font-bold flex items-center gap-3 text-gray-900">
          <img src="/logo.jpg" alt="AquiMismo Logo" className="w-12 h-12 rounded-full object-cover shadow-md border-2 border-white" />
          <span className="tracking-tight">AquiMismo</span>
        </div>
        <button
          onClick={() => setIsContactOpen(true)}
          className="px-6 py-2.5 rounded-full bg-[#D32F2F] text-white hover:bg-red-700 transition-colors text-sm font-medium shadow-lg shadow-red-200"
        >
          Contáctanos
        </button>
      </nav>

      <main>
        <Hero />
        <MapBubbles />
        <SmartMarket />
        <InstallGuide />
      </main>

      <Footer />

      {/* Modal */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
};

export default App;
