import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp';
import { Hero } from './components/sections/Hero';
import { Stats } from './components/sections/Stats';
import { Collections } from './components/sections/Collections';
import { TrustReviews } from './components/sections/TrustReviews';
import { Features } from './components/sections/Features';
import { StorePreview } from './components/sections/StorePreview';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Gallery } from './components/sections/Gallery';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';
import { Location } from './components/sections/Location';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { ScrollProgressIndicator } from './components/ui/ScrollProgressIndicator';
import { AnimatedBackground } from './components/ui/AnimatedBackground';
import { MobileStickyNav } from './components/ui/MobileStickyNav';

function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white font-inter antialiased selection:bg-[#C9A227] selection:text-[#0B0B0B] overflow-x-hidden relative pb-16 md:pb-0">
      <ScrollProgressIndicator />
      <LoadingScreen />
      
      {/* Global Animated Background System */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AnimatedBackground />
      </div>

      <Navbar />
      
      {/* Set main to z-10 so it rests above the fixed global background */}
      <main className="relative z-10">
        <Hero />
        <Stats />
        <Collections />
        <TrustReviews />
        <StorePreview />
        <Features />
        <About />
        <Experience />
        <Gallery />
        <Testimonials />
        <Contact />
        <Location />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileStickyNav />
    </div>
  );
}

export default App;
