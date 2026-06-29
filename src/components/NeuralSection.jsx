export default function NeuralSection() {
  return (
    <section className="w-full bg-[#F6F6F6] py-16">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-4 md:px-6">

        {/* LEFT IMAGE */}
        <div className="flex-1 flex justify-start">

          <img
            src="src\assets\images\neural.png"
            alt=""
            className="h-[300px] md:h-[400px] object-contain"
          />

        </div>

        {/* RIGHT TEXT */}
       <div className="flex-1 px-0 md:px-10 space-y-5 text-center md:text-left mt-10 md:mt-0">

          <p className="text-xs tracking-widest text-gray-400">
            SUMMER 2020
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#252B42] leading-snug">
            Part of the Neural Universe
          </h2>

          <p className="text-gray-500 max-w-md text-sm">
            We know how large objects will act, but things on a small scale.
          </p>

          <div className="flex gap-4 pt-2">

            <button className="bg-[#2DC071] text-white px-6 py-2 font-semibold rounded-sm">
              BUY NOW
            </button>

            <button className="border border-[#2DC071] text-[#2DC071] px-6 py-2 font-semibold rounded-sm">
              READ MORE
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}