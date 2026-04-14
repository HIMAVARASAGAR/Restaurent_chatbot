import { useLenis } from './hooks/useLenis';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Menu from './components/sections/Menu';
import Gallery from './components/sections/Gallery';
import Locations from './components/sections/Locations';
import ChatWidget from './components/chat/ChatWidget';
import ConciergeTab from './components/chat/ConciergeTab';
import ConciergeOverlay from './components/chat/ConciergeOverlay';

export default function App() {
  useLenis();

  return (
    <div className="min-h-screen bg-warm-50 text-warm-950 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <About />
        <Gallery />
        <Locations />
      </main>
      <Footer />
      <ConciergeOverlay />
      <ConciergeTab />
      <ChatWidget />
    </div>
  );
}
