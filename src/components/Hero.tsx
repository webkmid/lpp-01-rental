// src/components/Hero.tsx
const WA_NUMBER = '6281234567890';
const heroWaLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo, saya ingin info sewa mobil premium.')}`;

export const Hero = () => {
  return (
    <section id="hero" className="py-16 md:py-20 mb-10">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-9 items-center">
        {/* Left: Textual Content */}
        <div className="bg-gradient-to-b from-white to-slate-50 rounded-2xl md:rounded-3xl p-5 sm:p-7 shadow-[0_30px_80px_rgba(12,18,30,0.06)] border border-slate-900/5 lg:-rotate-[-1.2deg]">
          <div className="text-muted font-bold text-xs tracking-widest">
            PREMIUM • ARMADA TERJAGA • SUPPORT 24/7
          </div>
          <h1 className="mt-4 text-4xl font-extrabold text-slate-900 leading-tight">
            Sewa Mobil Mudah & Cepat — <span className="text-gold">Layanan Premium</span>
          </h1>
          <p className="text-muted mt-2.5">
            Armada bersih, sopir professional, lepas kunci tersedia. Pilih paket sesuai kebutuhan bisnis atau liburan Anda.
          </p>

          <div className="mt-6 flex gap-3 flex-wrap">
            <a href={heroWaLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-card-dark to-accent1 text-white font-extrabold">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              Booking WA
            </a>
            <a href="#mobil" className="py-2.5 px-4 rounded-xl border border-slate-900/10 font-semibold">
              Lihat Daftar Mobil
            </a>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="p-3 bg-gradient-to-r from-white to-slate-50 rounded-lg flex items-center gap-3">
              <div className="rounded-md bg-amber-100 text-amber-700 p-2">⭐</div>
              <div>
                <div className="font-bold text-slate-800">4.9/5</div>
                <div className="text-muted text-xs">Rating pelanggan</div>
              </div>
            </div>
            <div className="p-3 bg-gradient-to-r from-white to-slate-50 rounded-lg flex items-center gap-3">
              <div className="rounded-md bg-teal-100 text-teal-700 p-2">🕒</div>
              <div>
                <div className="font-bold text-slate-800">24/7</div>
                <div className="text-muted text-xs">Dukungan & reservasi</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visual Content */}
        <div className="relative flex justify-center items-center">
          <div className="w-full max-w-[520px] rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(2,6,23,0.08)] border border-slate-900/5">
            <div className="relative w-full pt-[56%]">
              <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop" alt="Mobil hero" className="absolute inset-0 w-full h-full object-cover"/>
            </div>
          </div>

          <div className="absolute right-3 sm:right-5 -bottom-7 z-10 bg-white p-3 sm:p-4 rounded-2xl shadow-[0_18px_40px_rgba(2,6,23,0.08)] flex gap-3.5 items-center border border-slate-900/5">
            <div>
              <div className="font-extrabold text-card-dark text-xl">120+</div>
              <div className="text-muted text-xs">Booking Per Bulan</div>
            </div>
            <div className="w-px h-9 bg-slate-900/10"></div>
            <div>
              <div className="font-extrabold text-card-dark text-xl">300+</div>
              <div className="text-muted text-xs">Armada Siap</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};