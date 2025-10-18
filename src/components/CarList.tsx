// src/components/CarList.tsx
import { useRef } from 'react';
import type { Car } from '../App'; // Impor tipe Car

// Data Mobil
const carsData: Car[] = [
  { name: 'Toyota Avanza', price: 'Rp 500.000', type: 'MPV', seats: 7, description: 'cocok keluarga', tag: { text: 'Popular', type: 'gold' }, image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1600&auto=format&fit=crop' },
  { name: 'Toyota Innova', price: 'Rp 700.000', type: 'MPV', seats: 7, description: 'nyaman & luas', tag: { text: 'Lepas Kunci', type: 'green' }, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop' },
  { name: 'Toyota Fortuner', price: 'Rp 1.200.000', type: 'SUV', seats: 7, description: 'tangguh', tag: { text: 'VIP', type: 'gold' }, image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=1600&auto=format&fit=crop' },
  { name: 'Toyota Alphard', price: 'Rp 2.000.000', type: 'MPV Luxury', seats: 7, description: 'fancy interior', tag: { text: 'Premium', type: 'gold' }, image: 'https://images.unsplash.com/photo-1549921296-3e8be5b2808a?q=80&w=1600&auto=format&fit=crop' },
  { name: 'Honda Civic', price: 'Rp 650.000', type: 'Sedan', seats: 5, description: '', tag: { text: 'Lepas Kunci', type: 'green' }, image: 'https://images.unsplash.com/photo-1470167290877-7d8d4a2f3bb7?q=80&w=1600&auto=format&fit=crop' },
];

// Props untuk CarList
interface CarListProps {
  onCarSelect: (car: Car) => void;
}

const CarTag = ({ text, type }: { text: string; type: 'gold' | 'green' }) => {
  const baseClasses = "inline-block py-1.5 px-2.5 rounded-full font-bold text-xs";
  const typeClasses = type === 'gold' 
    ? "bg-gradient-to-r from-amber-50 to-amber-100 text-gold border border-gold/10"
    : "bg-green-100 text-green-800 border border-green-700/10";
  return <span className={`${baseClasses} ${typeClasses}`}>{text}</span>;
};


export const CarList = ({ onCarSelect }: CarListProps) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (trackRef.current) {
      const scrollAmount = trackRef.current.clientWidth * 0.85;
      trackRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="mobil" className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-extrabold text-slate-900 text-2xl">Daftar Mobil</h2>
          <div className="text-muted">Gulir untuk melihat lebih banyak armada.</div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => scroll('left')} className="p-2 border border-slate-900/10 rounded-xl" aria-label="prev-car">◀</button>
          <button onClick={() => scroll('right')} className="p-2 border border-slate-900/10 rounded-xl" aria-label="next-car">▶</button>
        </div>
      </div>

      <div ref={trackRef} className="horizontal-track flex gap-4.5 overflow-x-auto pb-2 snap-x snap-mandatory">
        {carsData.map((car, index) => (
          <article
            key={index}
            onClick={() => onCarSelect(car)}
            className="flex-shrink-0 w-[280px] sm:w-[360px] snap-start bg-gradient-to-b from-white to-white/50 rounded-2xl overflow-hidden border border-slate-900/5 shadow-lg transition-all duration-200 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
          >
            <div className="block">
              <div className="relative w-full pt-[54%]">
                <img src={car.image} alt={car.name} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="p-3.5">
                <h3 className="font-extrabold text-lg text-slate-800">{car.name}</h3>
                <div className="text-muted text-sm mt-1.5">{car.type} • {car.seats} Kursi {car.description && `• ${car.description}`}</div>
                <div className="mt-3 flex items-center justify-between">
                  <CarTag text={car.tag.text} type={car.tag.type} />
                  <div className="text-indigo-600 font-extrabold">{car.price} <span className="text-muted text-sm font-normal">/ hari</span></div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};