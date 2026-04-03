import Header from './components/Header';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import SubscriptionPlans from './components/SubscriptionPlans';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import SubscribeForm from './components/SubscribeForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <ProductShowcase />
        <SubscriptionPlans />
        <HowItWorks />
        <Testimonials />
        <SubscribeForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
