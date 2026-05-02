const Location = () => {
  return (
    <section id="lokasi" className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12">
          <span className="block font-bold text-sm lg:text-lg text-orange-600 mb-1 uppercase tracking-wide">
            Kunjungi Kami
          </span>
          <h2 className="text-3xl font-bold md:text-4xl text-slate-800">
            Lokasi Outlet
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
          
          {/* Map (Kiri) */}
          <div className="w-full lg:w-2/3 h-64 md:h-96 rounded-2xl overflow-hidden bg-slate-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.034789398516!2d116.0954316!3d-8.5926522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcdbf5c51082ceb%3A0x67399db2cc750b28!2sJl.%20Sriwijaya%2C%20Kota%20Mataram%2C%20Nusa%20Tenggara%20Bar.!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Info Text (Kanan) */}
          <div className="w-full lg:w-1/3 flex flex-col justify-center gap-8 lg:pl-4">
            
            <div className="flex gap-4 items-start">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600 shrink-0 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">Alamat Outlet</h3>
                <p className="text-slate-600 leading-relaxed text-md">
                  Jl. Sriwijaya depan Toko Ida Mart Mataram.<br/>
                  <span className="text-orange-600 font-medium inline-block mt-1">📍 Container warna kuning</span>
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600 shrink-0 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">Jam Operasional</h3>
                <p className="text-slate-600 text-md">
                  Buka Setiap Hari<br/>
                  09:00 Pagi - 18:00 Sore
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
