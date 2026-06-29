import { ChevronLeft, ChevronRight } from "lucide-react";

export default function GreenBanner() {
  return (
    <section className="relative w-full h-[711px] overflow-hidden">

      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('src/assets/images/shop-hero-2-product-slide-2.jpg')",
        }}
      />

      {/* CONTENT */}
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 h-full flex flex-col md:flex-row items-center">

        {/* LEFT TEXT */}
        <div className="flex-1 text-white space-y-5">

          <p className="tracking-widest text-sm opacity-80">
            SUMMER 2020
          </p>

          <h2 className="text-4xl md:text-7xl font-bold leading-tight">
            Vita Classic <br /> Product
          </h2>

          <p className="max-w-md text-sm opacity-90">
            We know how large objects will act,
            but things on a small scale.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-lg font-semibold">
              $16.48
            </span>

            <button className="bg-white text-green-700 px-6 py-2 font-semibold">
              ADD TO CART
            </button>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center md:justify-end h-[300px] md:h-full mt-10 md:mt-0">

          <img
            src="src\assets\images\shop-hero-2-png-picture-1.png"
            className="h-full object-contain"
          />

        </div>
      </div>

      {/* ARROWS (opsiyonel ama tasarımda var) */}
      <button className="absolute left-6 top-1/2 -translate-y-1/2 text-white">
        <ChevronLeft size={32} />
      </button>

      <button className="absolute right-6 top-1/2 -translate-y-1/2 text-white">
        <ChevronRight size={32} />
      </button>

    </section>
  );
}