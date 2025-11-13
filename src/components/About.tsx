import { Users, Target, Award, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-black to-purple-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
              O nama
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Tim stručnjaka sa strašću za kreiranjem nezaboravnih trenutaka
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300">
            <Target className="text-purple-400 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-white mb-4">Naša vizija</h3>
            <p className="text-gray-300 leading-relaxed">
              PlayZone je više od običnog event tima - mi smo kreativci koji transformišu svaki događaj u spektakl.
              Sa godinama iskustva iza nas, postali smo sinonim za inovativne, energične i profesionalno izvedene događaje
              širom Srbije.
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-900/30 to-blue-900/20 backdrop-blur-sm border border-pink-500/20 rounded-2xl p-8 hover:border-pink-500/50 transition-all duration-300">
            <Zap className="text-pink-400 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-white mb-4">Naša misija</h3>
            <p className="text-gray-300 leading-relaxed">
              Kombinujemo profesionalnost, kreativnost i moderan pristup kako bismo svaki događaj učinili
              jedinstvenim. Od privatnih proslava do velikih korporativnih događaja - pružamo kompletnu produkciju
              koja nadmašuje očekivanja.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-black/40 backdrop-blur-sm border border-purple-500/10 rounded-xl hover:border-purple-500/30 transition-all duration-300">
            <div className="flex justify-center mb-4">
              <Users className="text-purple-400" size={40} />
            </div>
            <h4 className="text-3xl font-bold text-white mb-2">500+</h4>
            <p className="text-gray-400">Uspešnih događaja</p>
          </div>

          <div className="text-center p-6 bg-black/40 backdrop-blur-sm border border-pink-500/10 rounded-xl hover:border-pink-500/30 transition-all duration-300">
            <div className="flex justify-center mb-4">
              <Award className="text-pink-400" size={40} />
            </div>
            <h4 className="text-3xl font-bold text-white mb-2">150+</h4>
            <p className="text-gray-400">Zadovoljnih klijenata</p>
          </div>

          <div className="text-center p-6 bg-black/40 backdrop-blur-sm border border-blue-500/10 rounded-xl hover:border-blue-500/30 transition-all duration-300">
            <div className="flex justify-center mb-4">
              <Zap className="text-blue-400" size={40} />
            </div>
            <h4 className="text-3xl font-bold text-white mb-2">10+</h4>
            <p className="text-gray-400">Godina iskustva</p>
          </div>

          <div className="text-center p-6 bg-black/40 backdrop-blur-sm border border-purple-500/10 rounded-xl hover:border-purple-500/30 transition-all duration-300">
            <div className="flex justify-center mb-4">
              <Target className="text-purple-400" size={40} />
            </div>
            <h4 className="text-3xl font-bold text-white mb-2">100%</h4>
            <p className="text-gray-400">Posvećenost</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Zašto izabrati PlayZone?</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Mi ne organizujemo samo događaje - kreiramo doživljaje. Naš tim profesionalaca pokriva sve aspekte
              produkcije: od DJ-a i muzičke produkcije, preko profesionalnog fotografisanja i snimanja, do kompletne
              rasvete, ozvučenja i event marketinga. Sa nama, tvoj događaj postaje nezaboravan spektakl.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-300 text-sm">
                Kreativnost
              </span>
              <span className="px-4 py-2 bg-pink-500/20 border border-pink-500/50 rounded-full text-pink-300 text-sm">
                Profesionalnost
              </span>
              <span className="px-4 py-2 bg-blue-500/20 border border-blue-500/50 rounded-full text-blue-300 text-sm">
                Inovacija
              </span>
              <span className="px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-300 text-sm">
                Iskustvo
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
