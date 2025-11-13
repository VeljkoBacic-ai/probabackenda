import { useState } from 'react';
import { Image as ImageIcon, Instagram, Facebook } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'Sve' },
    { id: 'zurke', label: 'Žurke' },
    { id: 'rodjendani', label: 'Rođendani' },
    { id: 'korporativno', label: 'Korporativno' },
    { id: 'vencanja', label: 'Venčanja' }
  ];

  const galleryItems = [
    {
      category: 'zurke',
      color: 'from-purple-500 to-pink-500',
      title: 'Dj-ing Usluge',
      img: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Wikipedia_space_ibiza%2803%29.jpg'
    },
    {
      category: 'korporativno',
      color: 'from-blue-500 to-purple-500',
      title: 'Korporativni Događaji',
      img: 'https://www.threetomatoes.com/wp-content/uploads/2023/10/common-corporate-events.jpg'
    },
    {
      category: 'vencanja',
      color: 'from-yellow-500 to-pink-500',
      title: 'Venčanja',
      img: 'https://www.theknot.com/tk-media/images/c2764243-d846-4992-ad1c-7b299c0c5d67.jpg'
    },
    {
      category: 'zurke',
      color: 'from-green-500 to-blue-500',
      title: 'Festivali na otvorenom',
      img: 'https://www.datocms-assets.com/101439/1720690821-ultra-japan.jpg?auto=format&fit=crop&h=800&w=1200'
    },
    {
      category: 'zurke',
      color: 'from-red-500 to-purple-500',
      title: 'Privatne Proslave',
      img: 'https://images.squarespace-cdn.com/content/v1/60da576b8b440e12699c9263/1687239323157-UANHO23G1GZTGOOVUJ5E/BFA_37459_5207572%2Bweb+%282%29.jpg'
    }
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-black to-purple-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
              Galerija
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-8">
            Pogledaj neke od naših najuspešnijih događaja
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === category.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-60 group-hover:opacity-40 transition-opacity duration-300`}></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                <h3 className="text-white text-2xl font-bold text-center drop-shadow-lg">{item.title}</h3>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white text-sm">PlayZone Event Production</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-6">
            Želiš da vidiš više? Pratite nas na društvenim mrežama!
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="https://www.instagram.com/playzone.rs/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center"
            >
              <Instagram size={32} />
            </a>
            <a
              href="https://www.facebook.com/playzoneworld/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center"
            >
              <Facebook size={32} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
