import Navbar from './components/Navbar';
import Team from './components/Team';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
  <Team />
  <Contact />
      <Footer />
    </div>
  );
}

export default App;
