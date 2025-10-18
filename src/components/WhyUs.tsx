// src/components/WhyUs.tsx

const benefits = [
  { icon: '🛡️', title: 'Asuransi', description: 'Perjalanan dilindungi asuransi kecelakaan' },
  { icon: '🧰', title: 'Perawatan Rutin', description: 'Servis berkala & sanitasi sebelum penyewaan' },
  { icon: '📞', title: 'Customer Care 24/7', description: 'Bantuan cepat kapan saja' },
];

export const WhyUs = () => {
  return (
    <section id="why" className="mb-12 scroll-mt-20">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Left Side: Benefits */}
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Kenapa Pilih <span className="text-gold">LuxCar</span>?
          </h2>
          <p className="text-muted mt-2">
            Kami mengutamakan keselamatan, kenyamanan, dan kemudahan proses booking. Layanan personal, admin responsif, dan transparan.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-4">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="bg-gradient-to-b from-white to-white/50 p-4 rounded-xl shadow-lg border border-slate-900/5 flex gap-3.5 items-start">
                <div className="grid place-items-center w-14 h-14 rounded-xl text-2xl bg-gradient-to-br from-card-dark to-accent1 text-white flex-shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <div className="font-bold text-slate-800">{benefit.title}</div>
                  <div className="text-muted text-sm">{benefit.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Promo */}
        <div className="p-4.5 bg-gradient-to-b from-white to-white/50 rounded-2xl shadow-lg border border-slate-900/5">
          <h3 className="font-extrabold text-lg text-slate-900">Promo Bulan Ini</h3>
          <p className="text-muted mt-1">Diskon khusus untuk pemesanan lebih dari 3 hari & paket perusahaan.</p>

          <div className="mt-4 grid grid-cols-1 gap-3">
            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <div>
                <div className="font-bold text-slate-800">Paket Travel (3 hari)</div>
                <div className="text-muted text-sm">Hemat 10%</div>
              </div>
              <div className="text-gold font-bold">Rp 1.350.000</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <div>
                <div className="font-bold text-slate-800">Corporate Monthly</div>
                <div className="text-muted text-sm">Penawaran khusus untuk bisnis</div>
              </div>
              <div className="text-gold font-bold">Hubungi Kami</div>
            </div>
            <a href="#form" className="btn-cta mt-2 text-center inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-card-dark to-accent1 text-white font-extrabold">
              Check Availability
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};