import { useState, useEffect, useCallback, ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';

interface SlideControllerProps {
  slides: ReactNode[];
}

export function SlideController({ slides }: SlideControllerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [showThumbnailGrid, setShowThumbnailGrid] = useState(false);

  const paginate = useCallback(
    (newDirection: number) => {
      const newIndex = currentSlide + newDirection;
      if (newIndex >= 0 && newIndex < slides.length) {
        setDirection(newDirection);
        setCurrentSlide(newIndex);
      }
    },
    [currentSlide, slides.length]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showThumbnailGrid) {
        if (e.key === 'Escape') setShowThumbnailGrid(false);
        return;
      }
      
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        paginate(1);
      } else if (e.key === 'ArrowLeft') {
        paginate(-1);
      } else if (e.key === 'g' || e.key === 'G') {
        setShowThumbnailGrid(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [paginate, showThumbnailGrid]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.98
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.98
    })
  };

  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0f172a] grid-bg flex flex-col text-slate-50">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
         <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-600 rounded-full blur-[150px]" />
         <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-900 rounded-full blur-[150px]" />
      </div>

      <div className="flex-1 relative z-10 w-full h-full p-4 md:p-8 flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.3 }
            }}
            className="w-full max-w-6xl h-full flex items-center justify-center"
          >
            <div className="w-full h-full flex flex-col glass rounded-2xl shadow-2xl shadow-brand-900/20 p-6 md:p-12 xl:p-16 relative overflow-hidden">
                {slides[currentSlide]}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Grid Overlay */}
      <AnimatePresence>
        {showThumbnailGrid && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-[#0f172a]/95 backdrop-blur-xl p-8 overflow-y-auto"
          >
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-center mb-12">
                 <h2 className="text-3xl font-display font-bold text-white">Diapositivas</h2>
                 <button 
                  onClick={() => setShowThumbnailGrid(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors text-sm font-medium"
                 >
                   Cerrar (Esc)
                 </button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > currentSlide ? 1 : -1);
                      setCurrentSlide(index);
                      setShowThumbnailGrid(false);
                    }}
                    className={`aspect-video rounded-xl border-2 flex items-center justify-center relative transition-all overflow-hidden ${
                      index === currentSlide 
                      ? 'border-brand-400 active-tab' 
                      : 'border-white/10 glass hover:border-brand-400/50'
                    }`}
                  >
                     <span className="text-2xl font-bold text-slate-400 opacity-30 absolute">
                        {index + 1}
                     </span>
                     <div className="absolute inset-0 flex items-center justify-center p-4 transform scale-50 pointer-events-none opacity-80">
                        {/* We could render a mini version of the slide here, but it might be heavy. Just show number for now. */}
                     </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Footer */}
      <div className="absolute bottom-0 left-0 w-full z-20 flex justify-between items-center p-6 text-slate-500 text-sm">
        <div className="flex items-center gap-4">
            <span className="font-mono tracking-wider">
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
            <button 
              onClick={() => setShowThumbnailGrid(true)}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors group"
              title="Ver todas (G)"
            >
               <LayoutGrid size={18} className="group-hover:text-amber-400 transition-colors" />
            </button>
        </div>
        
        <div className="flex glass rounded-full p-1 shadow-lg">
          <button
            onClick={() => paginate(-1)}
            disabled={currentSlide === 0}
            className="p-2 rounded-full hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            title="Anterior (Flecha Izquierda)"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => paginate(1)}
            disabled={currentSlide === slides.length - 1}
            className="p-2 rounded-full hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            title="Siguiente (Flecha Derecha / Espacio)"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            <span>EN VIVO</span>
        </div>
      </div>

      {/* Top Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-slate-900 z-20">
        <div 
          className="h-full bg-gradient-to-r from-brand-600 to-brand-400 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
