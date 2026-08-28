import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Transformation } from './components/Transformation';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { MapPlaceholder } from './components/MapPlaceholder';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';

function App() {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Target the Name field and focus it after scroll finishes
      const nameInput = document.getElementById('name');
      if (nameInput) {
        setTimeout(() => {
          nameInput.focus();
        }, 800);
      }
    }
  };

  const handleScrollToPortfolio = () => {
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = portfolioSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-charcoal selection:bg-brand-accent selection:text-white antialiased">
      {/* Navigation */}
      <Navbar onGetQuoteClick={handleScrollToContact} />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Cinematic Hero */}
        <Hero 
          onViewWorkClick={handleScrollToPortfolio} 
          onConsultationClick={handleScrollToContact} 
        />

        {/* Google Trust Badges & Strips */}
        <TrustStrip />

        {/* Brand Editorial Statement */}
        <About onDiscoverWorkClick={handleScrollToPortfolio} />

        {/* Specialties / Service Offerings */}
        <Services />

        {/* Craftsmanship Portfolio Masonry & Lightbox */}
        <Portfolio />

        {/* Section divider and editorial statement */}
        <Transformation />

        {/* Core Value Pillars */}
        <WhyChooseUs />

        {/* Process Timeline */}
        <Process />

        {/* Verified Google Review Strip */}
        <Testimonials />

        {/* Call to Actions (WhatsApp & Call) */}
        <CTA />

        {/* Detailed Consultation Enquiry Form */}
        <Contact />

        {/* Chennai Bounds Map Placeholder */}
        <MapPlaceholder />
      </main>

      {/* Minimalist Footing */}
      <Footer />

      {/* Desktop & Mobile Conversion CTAs */}
      <FloatingContact onGetQuoteClick={handleScrollToContact} />
    </div>
  );
}

export default App;
