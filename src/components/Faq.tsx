// src/components/Faq.tsx

const faqData = [
  { question: 'Apa syarat untuk lepas kunci?', answer: 'Identitas diri (KTP/SIM), deposit & persetujuan syarat kontrak rental.' },
  { question: 'Apakah tersedia sopir?', answer: 'Tersedia sopir berlisensi dengan biaya tambahan atau sesuai paket.' },
  { question: 'Bagaimana jika terjadi kerusakan?', answer: 'Segera hubungi CS kami. Jika menggunakan asuransi, klaim akan diproses sesuai ketentuan.' },
];

export const Faq = () => {
  return (
    <section id="faq" className="mb-12 scroll-mt-20">
      <h2 className="text-2xl font-extrabold text-slate-900">Pertanyaan Umum (FAQ)</h2>
      <div className="text-muted mt-1">Jawaban singkat dan jelas agar Anda cepat paham</div>

      <div className="mt-6 space-y-3">
        {faqData.map((item, index) => (
          <details key={item.question} open={index === 0} className="bg-gradient-to-b from-white to-white/50 rounded-xl p-3 sm:p-4 border border-slate-900/5 shadow-md">
            <summary className="cursor-pointer flex items-center justify-between gap-3 font-bold text-slate-800">
              {item.question}
            </summary>
            <div className="mt-2 text-muted">{item.answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
};