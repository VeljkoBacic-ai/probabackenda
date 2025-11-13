import { Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-900/20 to-black"></div>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="flex justify-center mb-8">
          <Sparkles size={64} className="text-purple-500 animate-pulse" />
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 text-transparent bg-clip-text">
            PlayZone
          </span>
        </h1>

        <p className="text-2xl sm:text-3xl md:text-4xl text-gray-300 mb-4 font-light animate-fade-in-delay-1">
          Tvoj događaj. Naš spektakl.
        </p>

        <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-3xl mx-auto animate-fade-in-delay-2">
          Kreativna event agencija koja kombinuje zabavu, muziku, vizuelni identitet i nezaboravno iskustvo
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-3">
          <button
            onClick={scrollToContact}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg font-semibold rounded-full hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300"
          >
            Zakaži događaj
          </button>
          <button
            onClick={() => {
              const element = document.getElementById('services');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-4 border-2 border-purple-500 text-white text-lg font-semibold rounded-full hover:bg-purple-500/10 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300"
          >
            Naše usluge
          </button>
        </div>
      </div>
    </section>
  );
}
