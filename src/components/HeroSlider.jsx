import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { slides } from "../data/sliderData";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full h-[520px] md:h-[650px] overflow-hidden">

      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* ✅ FULL BACKGROUND IMAGE */}
          <img
            src={slide.image}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* CONTENT */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 h-full flex items-center">
            <div className="text-white max-w-xl space-y-6">

              <p className="tracking-widest text-sm">
                {slide.subtitle}
              </p>

              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                {slide.title}
              </h1>

              <p className="text-base md:text-lg max-w-[300px] md:max-w-none">
                {slide.description}
              </p>

              <button className="bg-[#2DC071] px-8 py-3 font-semibold">
                SHOP NOW
              </button>

            </div>
          </div>
        </div>
      ))}

      {/* ARROWS */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 text-white z-20"
      >
        <ChevronLeft size={40} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 text-white z-20"
      >
        <ChevronRight size={40} />
      </button>
<h1 className="text-4xl md:text-6xl font-bold leading-tight"></h1>
      {/* INDICATOR */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-[4px] w-12 cursor-pointer transition-all duration-300 ${
              current === i ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>

    </section>
  );
}