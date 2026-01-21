'use client';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@heroui/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselSlide {
  id: number;
  image: string;
  badge?: string;
  badgeColor?: string;
  title: string;
  description: string;
  buttonText: string;
  buttonAction?: () => void;
}

interface HeroCarouselProps {
  slides: CarouselSlide[];
  autoPlayInterval?: number; // en millisecondes
  className?: string;
}

export default function HeroCarousel({
  slides,
  autoPlayInterval = 2000,
  className = ''
}: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-play
  useEffect(() => {
    if (isPaused || slides.length <= 1) return;

    const interval = setInterval(() => {
      nextSlide();
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide, autoPlayInterval, slides.length]);

  const currentSlideData = slides[currentSlide];

  return (
    <div
      className={`relative w-full h-full ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Carousel Slide */}
      <div className="w-full h-full relative overflow-hidden transition-all duration-500">
        {/* Image de fond */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${currentSlideData.image})` }}
        />

        {/* Contenu texte */}
        <div className="container relative h-full flex items-center p-4 pb-20">
          <div className="max-w-xl">
            <h1 className="text-2xl sm:text-3xl lg:text-5xl text-black font-bold leading-tight mb-3 sm:mb-4 drop-shadow-lg">
              {currentSlideData.title}
            </h1>
            <p className="text-black text-sm sm:text-base lg:text-lg line-clamp-2 sm:line-clamp-3 drop-shadow-md opacity-90">
              {currentSlideData.description}
            </p>
            <Button
              variant="solid"
              color="primary"
              className="mt-4 sm:mt-6"
              onClick={currentSlideData.buttonAction}
            >
              {currentSlideData.buttonText}
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-1.5 sm:p-2 shadow-lg transition-all duration-200 hover:scale-110"
            aria-label="Slide précédent"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-1.5 sm:p-2 shadow-lg transition-all duration-200 hover:scale-110"
            aria-label="Slide suivant"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </button>
        </>
      )}

      {/* Dots Navigation */}
      {slides.length > 1 && (
        <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${index === currentSlide
                ? 'bg-white w-6 sm:w-8'
                : 'bg-white/50 hover:bg-white/75 w-2 sm:w-3'
                }`}
              aria-label={`Aller au slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
