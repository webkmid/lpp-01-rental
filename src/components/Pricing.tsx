// src/components/Pricing.tsx

const pricingPlans = [
  { name: 'Free', price: 'Rp 0', description: 'Listing sederhana, support email', features: ['Template dasar', 'Foto & deskripsi'], cta: { text: 'Pilih Free', type: 'outline' }, featured: false },
  { name: 'Premium', price: 'Rp 4.500.000', description: 'Satu kali pembayaran — fitur lengkap', features: ['Template premium + animasi', 'Integrasi WA & booking form', 'Gallery & SEO optimasi', 'Prioritas support'], cta: { text: 'Pilih Premium', type: 'primary' }, featured: true },
  { name: 'Enterprise', price: 'Custom', description: 'Untuk kebutuhan besar & integrasi', features: ['Kustom layout', 'Integrasi API', 'Retainer & maintenance'], cta: { text: 'Hubungi Kami', type: 'outline' }, featured: false },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="mb-12 scroll-mt-20">
      <h2 className="text-2xl font-extrabold text-slate-900">Paket</h2>
      <div className="text-muted mt-1">Sesuaikan pilihan Anda</div>

      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {pricingPlans.map((plan) => (
          <div key={plan.name} className={`p-4.5 bg-gradient-to-b from-white to-white/50 rounded-2xl shadow-lg border border-slate-900/5 transition-transform ${plan.featured ? 'scale-105 border-2 border-gold/20' : ''}`}>
            <div className={`text-sm font-semibold ${plan.featured ? 'text-slate-800' : 'text-muted'}`}>{plan.name}</div>
            <div className={`mt-3 font-extrabold ${plan.featured ? 'text-3xl text-gold' : 'text-2xl'}`}>{plan.price}</div>
            <div className="text-muted mt-2">{plan.description}</div>
            <ul className="mt-3 text-muted text-sm space-y-1">
              {plan.features.map(feature => <li key={feature}>• {feature}</li>)}
            </ul>
            <div className="mt-4">
              <a href="#form" className={plan.cta.type === 'primary' ? 'block text-center py-2.5 px-4 rounded-xl bg-gradient-to-r from-card-dark to-accent1 text-white font-extrabold' : 'block text-center py-2.5 px-4 rounded-xl border border-slate-900/10 font-semibold'}>
                {plan.cta.text}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};