// src/components/Testimonials.tsx
import { useDraggableScroll } from '../hooks/useDraggableScroll';

const testimonialsData = [
  { quote: 'Pelayanan ramah dan mobil sangat terawat. Proses booking cepat via WA.', author: 'Budi, Owner Toko A', location: 'Jakarta' },
  { quote: 'Harga kompetitif dan sopir profesional. Rekomendasi!', author: 'Sinta, UMKM B', location: 'Bandung' },
  { quote: 'Armada lengkap dan proses cepat. Saya akan repeat order.', author: 'Andi, Traveler', location: 'Surabaya' },
  { quote: 'Mobilnya bersih dan wangi, drivernya juga ramah. Perjalanan jadi nyaman.', author: 'Clara, Mahasiswi', location: 'Yogyakarta' },
];

export const Testimonials = () => {
  const { ref } = useDraggableScroll<HTMLDivElement>();
  
  return (
    <section id="testimoni" className="mb-12 scroll-mt-20">
      <h2 className="text-2xl font-extrabold text-slate-900">Testimoni Pelanggan</h2>
      <div className="text-muted mt-1">Ulasan asli dari pelanggan kami</div>

      <div ref={ref} className="horizontal-track cursor-grab active:cursor-grabbing flex gap-4 overflow-x-auto scroll-snap-x snap-mandatory pt-6 pb-2 -mt-2">
        {testimonialsData.map((testi, index) => (
          <div key={index} className="flex-shrink-0 w-[300px] sm:w-[420px] snap-start bg-gradient-to-b from-white to-white/50 p-4.5 rounded-2xl shadow-lg border border-slate-900/5">
            <div className="relative">
              <div className="absolute left-0 -top-2 text-6xl text-slate-900/5 font-serif">“</div>
              <p className="font-semibold text-slate-800 relative z-10">{testi.quote}</p>
              <div className="text-muted mt-3">— {testi.author}</div>
              <div className="text-muted text-sm">{testi.location}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};