import { Camera, Music, Lightbulb, PartyPopper, Megaphone, Video } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Camera,
      title: 'Fotografisanje',
      description: 'Profesionalni fotografi koji hvataju svaki trenutak tvog događaja. Kreativne kompozicije i vrhunski kvalitet.',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-900/30 to-pink-900/20'
    },
    {
      icon: Video,
      title: 'Video produkcija',
      description: 'Kinematografski video snimci koji pričaju priču tvog događaja. Montaža, efekti i profesionalna obrada.',
      gradient: 'from-pink-500 to-red-500',
      bgGradient: 'from-pink-900/30 to-red-900/20'
    },
    {
      icon: Music,
      title: 'DJ i muzička produkcija',
      description: 'Profesionalni DJ-evi koji stvaraju savršenu atmosferu. Od house-a do commerciala - muzika po tvojoj želji.',
      gradient: 'from-blue-500 to-purple-500',
      bgGradient: 'from-blue-900/30 to-purple-900/20'
    },
    {
      icon: Lightbulb,
      title: 'Rasveta i ozvučenje',
      description: 'Profesionalna LED rasveta, moving head spotovi i vrhunsko ozvučenje koje pretvara prostor u spektakl.',
      gradient: 'from-yellow-500 to-orange-500',
      bgGradient: 'from-yellow-900/30 to-orange-900/20'
    },
    {
      icon: PartyPopper,
      title: 'Organizacija događaja',
      description: 'Kompletna organizacija žurki, rođendana, korporativnih proslava i ekskluzivnih evenata. Od ideje do realizacije.',
      gradient: 'from-green-500 to-teal-500',
      bgGradient: 'from-green-900/30 to-teal-900/20'
    },
    {
      icon: Megaphone,
      title: 'Marketing i promocija',
      description: 'Digitalni marketing, društvene mreže i promocija tvog događaja. Kreiramo buzz i privlačimo publiku.',
      gradient: 'from-purple-500 to-blue-500',
      bgGradient: 'from-purple-900/30 to-blue-900/20'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-purple-900/10 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
              Naše usluge
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Sveobuhvatna produkcija događaja - sve što ti treba na jednom mestu
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group bg-gradient-to-br ${service.bgGradient} backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-2`}
              >
                <div className={`inline-block p-4 bg-gradient-to-r ${service.gradient} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-purple-900/40 to-pink-900/40 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Kompletna produkcija</h3>
            <p className="text-gray-300 max-w-2xl">
              Ne brini ni o čemu - mi pokrivamo sve aspekte tvog događaja. Od tehničke podrške do kreativne produkcije,
              naš tim profesionalaca pretvara tvoju viziju u realnost.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
