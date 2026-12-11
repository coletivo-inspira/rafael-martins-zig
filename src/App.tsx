import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Benefits from './components/Benefits';
import Clients from './components/Clients';
import PaymentOptions from './components/PaymentOptions';
import HowItWorks from './components/HowItWorks';
import LeadForm from './components/LeadForm';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import MobileBar from './components/MobileBar';

function App() {
  return (
    <div className="min-h-screen bg-white font-inter text-brand-ink">
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <Solutions />
        <PaymentOptions />
        <Benefits />
        <HowItWorks />
        <LeadForm />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileBar />
    </div>
  );
}

export default App;
