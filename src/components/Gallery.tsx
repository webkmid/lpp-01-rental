// src/components/Gallery.tsx

const images = [
  "https://images.unsplash.com/photo-1542000551806-94f1e9b7d4d0?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1600&auto=format&fit=crop",
];

export const Gallery = () => {
  return (
    <section id="gallery" className="mb-12 scroll-mt-20">
      <h2 className="text-2xl font-extrabold text-slate-900">Gallery Armada</h2>
      <div className="text-muted mt-1">Foto interior & exterior armada kami</div>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
        {images.map((src, index) => (
          <a key={index} href={src} target="_blank" rel="noopener noreferrer" className="block rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-105">
            <div className="relative pt-[56%]">
              <img src={src} alt={`Gallery image ${index + 1}`} className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};