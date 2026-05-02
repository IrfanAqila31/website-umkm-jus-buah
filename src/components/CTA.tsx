const CTA = () => {
  const phoneNumber = "6287862617492";
  const message = encodeURIComponent("Halo, saya ingin memesan jus buah.");
  const waLink = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <section id="pesan" className="py-12 bg-white">
      <div className="max-w-5xl mx-auto px-5">
        <div className="bg-orange-50 border border-orange-100 rounded-3xl p-8 md:p-10 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-10 shadow-sm relative overflow-hidden">
          
          {/* Efek Lingkaran Tipis di Latar Belakang */}
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-orange-200/40 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-orange-300/30 rounded-full blur-2xl"></div>

          <div className="text-center md:text-left flex-1 relative z-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Segarkan Harimu Sekarang!
            </h2>
            <p className="text-slate-600 text-base md:text-lg mb-6 leading-relaxed max-w-2xl">
              Nikmati kesegaran jus buah murni tanpa tambahan pemanis buatan, di-blend langsung saat Anda pesan. Kami juga siap melayani pemesanan jumlah besar untuk rapat, arisan, atau kumpul keluarga.
            </p>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-sm font-semibold text-slate-700">
              <span className="flex items-center gap-1.5 bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-orange-100/50">
                ✨ 100% Buah Asli
              </span>
              <span className="flex items-center gap-1.5 bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-orange-100/50">
                🚚 Bisa Delivery
              </span>
              {/* <span className="flex items-center gap-1.5 bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-orange-100/50">
                📦 Terima Partai Besar
              </span> */}
            </div>
          </div>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-3.5 rounded-xl font-bold shadow hover:shadow-lg transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M11.99 2C6.47 2 2 6.48 2 12c0 1.76.46 3.42 1.25 4.89L2 22l5.24-1.22A9.97 9.97 0 0011.99 22c5.52 0 10-4.48 10-10s-4.48-10-10-10zm5.42 14.15c-.24.68-1.42 1.3-1.95 1.38-.48.07-1.12.19-3.23-.68-2.53-1.05-4.14-3.64-4.26-3.8-.13-.17-1.02-1.36-1.02-2.6 0-1.24.64-1.85.87-2.09.22-.22.48-.28.64-.28.16 0 .32 0 .46.01.15.01.35-.06.54.41.2.48.68 1.66.74 1.78.06.12.1.26.02.42-.08.16-.13.26-.26.42-.13.16-.28.35-.39.46-.13.13-.28.28-.12.56.16.28.71 1.18 1.53 1.91 1.05.94 1.91 1.23 2.19 1.37.28.14.44.11.61-.07.17-.18.73-.85.92-1.14.2-.29.4-.24.66-.14.26.1 1.66.78 1.94.92.29.14.48.21.55.33.07.12.07.7-.17 1.38z" />
            </svg>
            Pesan via WA
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
