import { useState, useEffect } from 'react';
import { Headphones, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'Listen with the most advanced AI voices',
    subtitle: 'Experience natural-sounding speech powered by cutting-edge neural networks',
    cta: 'Try Now',
    gradient: 'from-indigo-600 via-purple-600 to-pink-500',
    avatars: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    ],
  },
  {
    id: 2,
    title: 'Turn any text into audiobooks',
    subtitle: 'Import documents, articles, or paste text to listen instantly',
    cta: 'Get Started',
    gradient: 'from-blue-600 via-cyan-500 to-teal-400',
    avatars: [
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    ],
  },
  {
    id: 3,
    title: 'Listen at your own pace',
    subtitle: 'Adjust speed, choose voices, and customize your experience',
    cta: 'Explore',
    gradient: 'from-violet-600 via-fuchsia-500 to-rose-500',
    avatars: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face',
    ],
  },
];

interface HeroSectionProps {
  onTryNow: () => void;
}

export function HeroSection({ onTryNow }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[currentSlide];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl mx-4 mt-4" style={{ width: 'calc(100% - 32px)' }}>
      <div 
        className={`relative bg-gradient-to-r ${slide.gradient} p-6 min-h-[180px] flex flex-col justify-between transition-all duration-500`}
      >
        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-4">
              <h2 className="text-2xl font-bold text-white mb-2 leading-tight">
                {slide.title}
              </h2>
              <p className="text-white/80 text-sm mb-4 hidden sm:block">
                {slide.subtitle}
              </p>
              <button
                onClick={onTryNow}
                className="bg-white text-gray-900 px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-white/90 transition-colors shadow-lg"
              >
                {slide.cta}
              </button>
            </div>
            
            {/* Avatars */}
            <div className="relative flex-shrink-0">
              <div className="relative w-20 h-20">
                {/* Headphones icon */}
                <div className="absolute top-0 right-0 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Headphones className="w-5 h-5 text-white" />
                </div>
                
                {/* Avatar stack */}
                <div className="absolute bottom-0 left-0 flex -space-x-2">
                  {slide.avatars.map((avatar, index) => (
                    <div
                      key={index}
                      className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-md"
                      style={{ zIndex: slide.avatars.length - index }}
                    >
                      <img
                        src={avatar}
                        alt={`Avatar ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-4">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-4' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
