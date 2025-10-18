// src/components/Footer.tsx

export const Footer = () => {
  return (
    <footer className="max-w-[1200px] mx-auto px-5 mb-14">
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <div className="font-extrabold text-lg text-slate-900">LuxCar</div>
          <div className="text-muted mt-2">Premium rental mobil — aman, nyaman, & terpercaya.</div>
          <div className="text-muted mt-3">© {new Date().getFullYear()} LuxCar</div>
        </div>

        <div>
          <div className="font-bold text-slate-800">Quick Links</div>
          <ul className="mt-3 text-muted space-y-2">
            <li><a href="#mobil">Daftar Mobil</a></li>
            <li><a href="#why">Kenapa Pilih</a></li>
            <li><a href="#cara">Cara Pesan</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        <div>
          <div className="font-bold text-slate-800">Ikuti Kami</div>
          <div className="mt-3 flex gap-3">
            <a className="py-2 px-3 rounded-xl border border-slate-900/10" href="#" aria-label="Instagram">IG</a>
            <a className="py-2 px-3 rounded-xl border border-slate-900/10" href="#" aria-label="Facebook">FB</a>
            <a className="py-2 px-3 rounded-xl border border-slate-900/10" href="#" aria-label="Tiktok">TT</a>
          </div>
        </div>
      </div>
      <div className="mt-8 text-muted text-sm">Powered by You • All rights reserved</div>
    </footer>
  );
};