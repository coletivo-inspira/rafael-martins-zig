import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Clients from './components/Clients';
import Solutions from './components/Solutions';
import PaymentOptions from './components/PaymentOptions';
import WhyZig from './components/WhyZig';
import CaseStudy from './components/CaseStudy';
import HowItWorks from './components/HowItWorks';
import LeadForm from './components/LeadForm';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import MobileBar from './components/MobileBar';
import LanguageProvider from './i18n/LanguageProvider';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white font-inter text-brand-ink">
        <Navbar />
        <main>
          <Hero />
          <Clients />
          <Solutions />
          <PaymentOptions />
          <WhyZig />
          <CaseStudy />
          <HowItWorks />
          <LeadForm />
          <FAQ />
          <FinalCTA />
        </main>
        <Footer />
        <WhatsAppButton />
        <MobileBar />
      </div>
    </LanguageProvider>
  );
}

export default App;
