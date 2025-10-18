// src/components/HowToOrder.tsx

const steps = [
  { title: 'Pilih Kendaraan', description: 'Telusuri daftar mobil dan pilih tipe serta paket yang sesuai.' },
  { title: 'Isi Form', description: 'Masukkan data, tanggal, serta permintaan khusus Anda.' },
  { title: 'Konfirmasi via WA', description: 'Tim kami akan menghubungi untuk konfirmasi dan pembayaran.' },
];

export const HowToOrder = () => {
  return (
    <section id="cara" className="mb-12 scroll-mt-20">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Cara Pemesanan</h2>
        <p className="text-muted mt-2">Langkah mudah agar Anda cepat dapat kendaraan yang diinginkan.</p>

        <ol className="mt-6 space-y-4">
          {steps.map((step, index) => (
            <li key={step.title} className="bg-white rounded-lg p-4 shadow-sm flex gap-4 items-start">
              <div className="grid place-items-center w-12 h-12 rounded-lg bg-amber-50 font-bold text-gold flex-shrink-0">
                {index + 1}
              </div>
              <div>
                <div className="font-bold text-slate-800">{step.title}</div>
                <div className="text-muted text-sm">{step.description}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};