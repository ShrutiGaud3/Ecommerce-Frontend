import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  id: number;
  image: string;
  brand: string;
  title: string;
  subtitle: string;
  discount: string;
  buttonText: string;
  bgColor: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    brand: 'VELORA LUXE',
    title: 'Big Fashion Festival',
    subtitle: 'Elevate your aesthetic with curated high-fashion silhouettes crafted for timeless luxury.',
    discount: '50% - 80% off',
    buttonText: 'Explore',
    bgColor: 'bg-[#F7F2EC]'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
    brand: 'VELORA HERITAGE',
    title: 'Autumn / Winter Edit',
    subtitle: 'Unveiling classic outerwear, tailoring, and soft knitwear designed for modern elegance.',
    discount: 'Up to 60% off',
    buttonText: 'Shop Collection',
    bgColor: 'bg-[#EFEFEF]'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    brand: 'VELORA ATELIER',
    title: 'Modern Couture',
    subtitle: 'Precision cuts, premium fabrics, and understated luxury for every occasion.',
    discount: 'Min 40% off',
    buttonText: 'Discover Now',
    bgColor: 'bg-[#F2EFE9]'
  }
];

export const HeroCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[currentSlide];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        
        {/* Split Banner Layout with Fixed Height (Matching Reference Image 1) */}
        <div className={`grid grid-cols-1 md:grid-cols-2 rounded-sm overflow-hidden h-[460px] sm:h-[500px] md:h-[520px] lg:h-[560px] transition-colors duration-700 ${slide.bgColor}`}>
          
          {/* Left: High-Fashion Model Image (Uncropped Top Fit) */}
          <div className="relative h-[280px] sm:h-[320px] md:h-full w-full overflow-hidden bg-gray-100">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out hover:scale-105"
            />
          </div>

          {/* Right: Editorial Typography Content (Fixed Height Flex) */}
          <div className="flex flex-col justify-center items-center text-center p-6 sm:p-8 md:p-12 lg:p-16 h-full overflow-hidden">
            <span className="text-xs md:text-sm uppercase tracking-[0.3em] font-semibold text-gray-500 mb-3">
              {slide.brand}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-4 leading-tight">
              {slide.title}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 max-w-md mb-6 leading-relaxed hidden sm:block">
              {slide.subtitle}
            </p>
            <div className="font-serif text-2xl md:text-3xl italic text-gray-800 font-medium mb-8">
              {slide.discount}
            </div>
            <Link
              to="/products"
              className="inline-block border border-gray-900 text-gray-900 px-8 py-3 text-xs md:text-sm font-semibold uppercase tracking-widest hover:bg-gray-900 hover:text-white transition-all duration-300 shadow-xs"
            >
              {slide.buttonText}
            </Link>
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-gray-800 hover:bg-white hover:shadow-md transition-all hidden sm:flex"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-gray-800 hover:bg-white hover:shadow-md transition-all hidden sm:flex"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 transition-all rounded-full ${
                currentSlide === idx ? 'w-8 bg-gray-900' : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
