
import React from 'react';

export const MemoryGallery: React.FC = () => {
  const memories = [
    { id: 1, url: 'https://picsum.photos/seed/mem1/600/800', caption: 'The Classic Look' },
    { id: 2, url: 'https://picsum.photos/seed/mem2/600/800', caption: 'Adventure Time' },
    { id: 3, url: 'https://picsum.photos/seed/mem3/600/800', caption: 'Gaming Sessions' },
    { id: 4, url: 'https://picsum.photos/seed/mem4/600/800', caption: 'Family Moments' },
    { id: 5, url: 'https://picsum.photos/seed/mem5/600/800', caption: 'The Big Trip' },
    { id: 6, url: 'https://picsum.photos/seed/mem6/600/800', caption: 'Just Being Us' },
  ];

  return (
    <section className="space-y-6 py-4">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-extrabold text-white">Memory Lane</h2>
          <p className="text-slate-500 text-sm">Our best moments captured.</p>
        </div>
        <i className="fas fa-camera-retro text-2xl text-pink-500"></i>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {memories.map((mem, i) => (
          <div 
            key={mem.id} 
            className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-slate-800 animate-galleryEntry cursor-pointer transition-all duration-500 ease-out hover:scale-[1.04] hover:-translate-y-1 hover:shadow-[0_10px_30px_-5px_rgba(59,130,246,0.4)]"
            style={{ 
              animationDelay: `${i * 150}ms`, 
              animationFillMode: 'both' 
            }}
          >
            <img 
              src={mem.url} 
              alt={mem.caption} 
              className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex items-end p-4 opacity-90 transition-opacity group-hover:opacity-100">
              <span className="text-[10px] font-black text-white uppercase tracking-widest drop-shadow-md">{mem.caption}</span>
            </div>
            
            {/* Glossy Overlay for tactile feel */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            {/* Interactive Border */}
            <div className="absolute inset-0 border border-white/5 group-hover:border-blue-500/40 rounded-2xl transition-colors duration-500"></div>
          </div>
        ))}
      </div>

      <div className="bg-blue-600/10 border border-blue-500/20 p-4 rounded-2xl text-center backdrop-blur-sm group cursor-default">
        <p className="text-blue-400 text-sm group-hover:animate-pulse">More memories coming soon! 🚀</p>
      </div>

      <style>{`
        @keyframes galleryEntry {
          from { 
            transform: translateY(40px) scale(0.9);
            opacity: 0;
            filter: blur(8px);
          }
          to { 
            transform: translateY(0) scale(1);
            opacity: 1;
            filter: blur(0);
          }
        }
        .animate-galleryEntry {
          animation: galleryEntry 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>
    </section>
  );
};
