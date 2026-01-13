

import React, { useRef, useState, useEffect } from 'react';

const Carousel = ({ autoplay = true, autoplayInterval = 2000 }) => {
  const trackRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = ['/images/car.avif', '/images/car1.avif', '/images/car2.avif'];

  useEffect(() => {
    if (!trackRef.current) return;
    const percent = (currentSlide * 100) / slides.length;
    trackRef.current.style.transform = `translateX(-${percent}%)`;
  }, [currentSlide, slides.length]);

  useEffect(() => {
    if (!autoplay) return;
    const id = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % slides.length);
    }, autoplayInterval);
    return () => clearInterval(id);
  }, [autoplay, autoplayInterval, slides.length]);

  const next = () => setCurrentSlide((s) => (s + 1) % slides.length);
  const prev = () => setCurrentSlide((s) => (s - 1 + slides.length) % slides.length);

  return (
    <div className="carousel-container relative w-300 overflow-hidden ml-82.5">
      <div
        ref={trackRef}
        className="flex transition-transform duration-500 ease-in-out"
        style={{ width: `${slides.length * 100}%` }}
      >
        {slides.map((src, idx) => (
          <div key={idx} className="slide w-full">
            <img src={src} alt={`Slide ${idx + 1}`} className="w-full h-125 object-cover" />
          </div>
        ))}
      </div>

      <button
        onClick={prev}
        className="absolute top-1/2 left-7.5 transform -translate-y-1/2 p-3 bg-black bg-opacity-50 text-white z-10 rounded-3xl"
      >
        &#10094;
      </button>

      <button
        onClick={next}
        className="absolute top-1/2 right-7.5 transform -translate-y-1/2 p-3 bg-black bg-opacity-50 text-white z-10 rounded-3xl"
      >
        &#10095;
      </button>
    </div>
  );
};

export default Carousel;