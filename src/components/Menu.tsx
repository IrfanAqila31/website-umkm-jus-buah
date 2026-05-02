import { useState } from 'react';
import { juiceItems, snackItems } from '../data/menu';

type MenuItem = {
  id: number;
  name: string;
  price: string;
  image: string;
  badge: string;
};

// Reusable card component
const MenuCard = ({ item }: { item: MenuItem }) => (
  <article 
    className="group bg-white rounded-xl md:rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col"
  >
    {/* Image Wrapper */}
    <div className="relative w-full aspect-square overflow-hidden">
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
      />
      {/* Badge */}
      {item.badge && (
        <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-orange-500/90 backdrop-blur-sm text-white px-2 py-0.5 md:px-2.5 md:py-1 rounded-full text-[8px] md:text-[10px] font-bold shadow-sm uppercase tracking-wider">
          {item.badge}
        </div>
      )}
      {/* Gradient Overlay bottom to match text */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-linear-to-t from-black/20 to-transparent pointer-events-none"></div>
    </div>

    {/* Content */}
    <div className="p-3 md:p-5 flex flex-col grow text-center">
      <h3 className="text-sm md:text-lg font-bold text-slate-800 mb-1 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2">
        {item.name}
      </h3>
      <div className="text-sm md:text-lg font-bold text-orange-600 mt-auto">
        {item.price}
      </div>
    </div>
  </article>
);

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState<'Jus Buah' | 'Cemilan'>('Jus Buah');

  const currentItems = activeCategory === 'Jus Buah' ? juiceItems : snackItems;
  const title = activeCategory === 'Jus Buah' ? 'Menu Jus Segar Kami' : 'Cemilan Pendamping';
  const subtitle = activeCategory === 'Jus Buah' ? 'Pilihan Terbaik' : 'Pelengkap Spesial';

  return (
    <section id="menu" className="pt-30 pb-28 bg-slate-50">
      <div className="container mx-auto">
        <div className="w-full px-5">
          
          {/* Header Dinamis */}
          <header className="max-w-xl mx-auto text-center mb-8">
            <span className="block font-bold text-sm lg:text-lg text-orange-600 mb-1 uppercase tracking-wide transition-all">
              {subtitle}
            </span>
            <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl text-slate-800 mb-4 transition-all">
              {title}
            </h2>
            <p className="text-md text-slate-600 leading-relaxed transition-all">
              {activeCategory === 'Jus Buah' 
                ? <>Terbuat dari 100% buah asli pilihan tanpa pemanis buatan,<br />di-blend fresh setiap hari untuk menemani aktivitasmu.</>
                : <>Camilan gurih dan lezat yang cocok dinikmati bersama kesegaran jus buah pilihan Anda.</>}
            </p>
          </header>

          {/* Filter Buttons */}
          <nav className="flex justify-center gap-4 mb-12" aria-label="Menu Filter">
            <button 
              onClick={() => setActiveCategory('Jus Buah')}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 border ${
                activeCategory === 'Jus Buah' 
                  ? 'bg-orange-500 text-white border-orange-500 shadow-md scale-105' 
                  : 'bg-white text-slate-600 border-slate-200 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-500'
              }`}
            >
              Jus Buah
            </button>
            <button 
              onClick={() => setActiveCategory('Cemilan')}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 border ${
                activeCategory === 'Cemilan' 
                  ? 'bg-orange-500 text-white border-orange-500 shadow-md scale-105' 
                  : 'bg-white text-slate-600 border-slate-200 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-500'
              }`}
            >
              Cemilan
            </button>
          </nav>

          {/* Grid Cards Dinamis */}
          <div className="min-h-[400px]">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 max-w-7xl mx-auto">
              {currentItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Menu;
