import { Instagram, Facebook, Mail, Phone, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-purple-500" size={32} />
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
                PlayZone
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Kreativna event agencija koja pretvara tvoje ideje u nezaboravne događaje.
              Od žurki do korporativnih proslava - mi smo tu da stvorimo spektakl.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/playzone.rs/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-purple-500/20 rounded-lg hover:bg-purple-500/30 transition-colors"
              >
                <Instagram className="text-purple-400" size={20} />
              </a>
              <a
                href="https://www.facebook.com/playzoneworld/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-blue-500/20 rounded-lg hover:bg-blue-500/30 transition-colors"
              >
                <Facebook className="text-blue-400" size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Usluge</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Fotografisanje
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Video produkcija
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors">
                  DJ i muzika
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Rasveta i ozvučenje
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Organizacija događaja
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Marketing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Kontakt</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="text-purple-400" size={18} />
                <a href="tel:+381641234567" className="text-gray-400 hover:text-purple-400 transition-colors">
                  +381 64 123 4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="text-pink-400" size={18} />
                <a href="mailto:info@playzone.rs" className="text-gray-400 hover:text-pink-400 transition-colors">
                  info@playzone.rs
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3">Radno vreme</h4>
              <p className="text-gray-400 text-sm">Pon - Pet: 10:00 - 20:00</p>
              <p className="text-gray-400 text-sm">Subota: 12:00 - 18:00</p>
              <p className="text-gray-400 text-sm">Nedelja: Po dogovoru</p>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} PlayZone. Sva prava zadržana. | Dizajnirano od strane
              <a href="https://velbyte.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline ml-1">VelByte</a>
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                Uslovi korišćenja
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                Politika privatnosti
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
