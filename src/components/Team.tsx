
const employees = [
  {
    name: 'OGI',
    role: 'Iskusni DJ & Producent',
  img: '/OGI.jpeg'
  },
  {
    name: 'EEWKO',
    role: 'DJ & Muzika',
  img: '/EVKO.jpeg'
  },
  {
    name: '5AR',
    role: 'DJ & Muzika',
  img: '/5AR.jpeg'
  }
];

export default function Team() {
  return (
    <section id="team" className="py-20 bg-gradient-to-b from-purple-900/10 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
              Naš tim
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-8">
            Upoznajte naše zaposlene i njihove uloge u PlayZone timu
          </p>
        </div>
  <div className="flex flex-wrap justify-center gap-8">
          {employees.map((emp, idx) => (
            <div key={idx} className="bg-black/40 rounded-2xl p-6 flex flex-col items-center shadow-lg shadow-purple-500/10">
              <img src={emp.img} alt={emp.name} className="w-40 h-40 rounded-full object-cover mb-4 border-4 border-purple-500" />
              <h3 className="text-xl font-bold text-white mb-2">{emp.name}</h3>
              <p className="text-purple-400 text-sm font-medium">{emp.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
