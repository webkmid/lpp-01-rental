// src/components/BookingForm.tsx
import { useState, useEffect, forwardRef, useImperativeHandle, useRef } from 'react';
import type { Car } from '../App';

const WA_NUMBER = '6281234567890';

interface BookingFormProps {
  selectedCar: Car | null;
}

// Data untuk dropdown
const carOptions = [
  { value: 'Toyota Avanza|Rp 500.000', label: 'Toyota Avanza — Rp 500.000 / hari' },
  { value: 'Toyota Innova|Rp 700.000', label: 'Toyota Innova — Rp 700.000 / hari' },
  { value: 'Toyota Fortuner|Rp 1.200.000', label: 'Toyota Fortuner — Rp 1.200.000 / hari' },
  { value: 'Toyota Alphard|Rp 2.000.000', label: 'Toyota Alphard — Rp 2.000.000 / hari' },
];

export const BookingForm = forwardRef<HTMLElement, BookingFormProps>(({ selectedCar }, ref) => {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [vehicle, setVehicle] = useState(carOptions[0].value);
  const [request, setRequest] = useState('');
  
  const formSectionRef = useRef<HTMLElement>(null);
  
  // Meneruskan ref ke elemen section
  useImperativeHandle(ref, () => formSectionRef.current!, []);

  useEffect(() => {
    if (selectedCar) {
      const carValue = `${selectedCar.name}|${selectedCar.price}`;
      // Pastikan value ada di options sebelum di-set
      if(carOptions.some(opt => opt.value === carValue)) {
        setVehicle(carValue);
      }
    }
  }, [selectedCar]);

  const handleBooking = () => {
    if (!name || !date || !vehicle) {
      alert('Isi Nama, Tanggal, dan Pilihan Kendaraan terlebih dahulu.');
      return;
    }
    const [vehicleName, price] = vehicle.split('|');
    const text = `Halo LuxCar, saya ingin booking.\nNama: ${name}\nTanggal: ${date}\nKendaraan: ${vehicleName}\nHarga: ${price || ''}\nRequest: ${request}`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };
  
  const [vehicleName, price] = vehicle.split('|');

  return (
    <section id="form" className="mb-12 scroll-mt-20" ref={formSectionRef}>
      <h2 className="font-extrabold text-2xl text-slate-900">Form Pemesanan</h2>
      <div className="text-muted mt-1">Isi detail pemesanan, lalu chat WA untuk konfirmasi</div>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <form onSubmit={(e) => e.preventDefault()} className="p-4.5 bg-gradient-to-b from-white to-white/50 rounded-2xl shadow-lg border border-slate-900/5 space-y-4">
          <div>
            <label className="text-muted text-sm">Nama</label>
            <input value={name} onChange={(e) => setName(e.target.value)} type="text" required className="w-full mt-1 p-3 rounded-lg border border-gray-200" placeholder="Nama lengkap" />
          </div>
          <div>
            <label className="text-muted text-sm">Tanggal</label>
            <input value={date} onChange={(e) => setDate(e.target.value)} type="date" required className="w-full mt-1 p-3 rounded-lg border border-gray-200" />
          </div>
          <div>
            <label className="text-muted text-sm">Pilih Kendaraan</label>
            <select value={vehicle} onChange={(e) => setVehicle(e.target.value)} className="w-full mt-1 p-3 rounded-lg border border-gray-200">
              {carOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </div>
          <div>
            <label className="text-muted text-sm">Spesial Request</label>
            <textarea value={request} onChange={(e) => setRequest(e.target.value)} rows={4} className="w-full mt-1 p-3 rounded-lg border border-gray-200" placeholder="Contoh: car seat, antar jam 09:00, dsb"></textarea>
          </div>
          <div className="flex gap-3 items-center">
            <button onClick={handleBooking} type="button" className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-card-dark to-accent1 text-white font-extrabold">
              Chat via WhatsApp
            </button>
            <button onClick={() => { setName(''); setDate(''); setVehicle(carOptions[0].value); setRequest('')}} type="reset" className="py-2.5 px-4 rounded-xl border border-slate-900/10 font-semibold">
              Reset
            </button>
          </div>
        </form>

        <aside className="p-4.5 bg-gradient-to-b from-white to-white/50 rounded-2xl shadow-lg border border-slate-900/5">
          <h3 className="font-extrabold text-lg">Ringkasan Pesanan</h3>
          <div id="orderSummary" className="mt-4 bg-white p-3 rounded-lg">
            {!name && !date ? (
                <div className="text-muted text-sm">Isi form di kiri untuk menampilkan ringkasan otomatis</div>
            ) : (
                <>
                    <div className="font-bold">{name || '—'}</div>
                    {date && <div className="text-muted text-sm">Tanggal: {date}</div>}
                    <div className="mt-2">
                        <div className="font-bold">{vehicleName}</div>
                        <div className="text-muted text-sm">{price || ''}</div>
                    </div>
                    {request && <div className="text-muted text-sm mt-2">Request: {request}</div>}
                </>
            )}
          </div>
          <div className="mt-6">
            <h4 className="font-bold">Kontak Cepat</h4>
            <div className="text-muted mt-2">WhatsApp: <a href={`https://wa.me/${WA_NUMBER}`} className="text-gold font-bold" target="_blank" rel="noopener noreferrer">+62 812 3456 7890</a></div>
            <div className="text-muted mt-1">Alamat: Jl. Merdeka No.123, Jakarta</div>
          </div>
        </aside>
      </div>
    </section>
  );
});