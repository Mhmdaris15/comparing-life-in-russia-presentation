import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { slides } from './slides';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = slides.length;

  const nextSlide = useCallback(
    () => setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : prev)),
    [totalSlides]
  );

  const prevSlide = useCallback(
    () => setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev)),
    []
  );

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Progress Percentage
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div className="relative w-full h-screen bg-slate-900 text-slate-50 overflow-hidden font-sans selection:bg-sky-500/30">
      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 w-full h-1.5 bg-white/10 z-50">
        <div
          className="h-full bg-sky-400 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Slide Counter */}
      <div className="fixed bottom-10 left-8 text-slate-400 z-50 font-mono text-sm">
        {currentSlide + 1} / {totalSlides}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="fixed bottom-8 right-20 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all z-50 disabled:opacity-30"
        disabled={currentSlide === 0}
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="fixed bottom-8 right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all z-50 disabled:opacity-30"
        disabled={currentSlide === totalSlides - 1}
      >
        <ChevronRight size={24} />
      </button>

      {/* Slides */}
      <div className="w-full h-full relative">
        {slides.map((SlideComponent, index) => (
          <SlideComponent key={index} isActive={currentSlide === index} />
        ))}
      </div>
    </div>
  );
}

export default App;
