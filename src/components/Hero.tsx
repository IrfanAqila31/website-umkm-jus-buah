import bgImage from '../assets/img/background.jpg';

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="h-[90vh] bg-cover bg-center flex items-center justify-center text-center text-white px-6 md:px-12 relative"
      style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bgImage})` }}
    >
      <div className="max-w-3xl z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 drop-shadow-lg">
          Kesegaran Buah Asli di Setiap Tegukan!
        </h2>
        <p className="text-lg md:text-xl mb-10 drop-shadow-md text-gray-100">
          Nikmati jus sehat, murni tanpa pemanis buatan, dibuat langsung di stand kami untuk hari yang lebih semangat.
        </p>
        <div className="flex md:flex-row gap-4 justify-center">
          <a 
            href="#menu" 
            className="px-7 md:px-8 py-3 rounded-full font-medium text-sm md:text-base bg-orange-500 text-white hover:bg-orange-600 transition duration-300 shadow-lg"
          >
            Lihat Menu
          </a>
          <a 
            href="#location" 
            className="px-7 md:px-8 py-3 rounded-full font-medium text-sm md:text-base bg-white text-gray-900 hover:bg-gray-100 transition duration-300 shadow-lg"
          >
            Kunjungi Stand
          </a>
        </div>
      </div>
    </section>
  );
}
