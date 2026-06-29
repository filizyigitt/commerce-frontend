import menImg from "../assets/images/men.png";
import womenImg from "../assets/images/women.png";
import accImg from "../assets/images/accessories.png";
import kidsImg from "../assets/images/kids.png";

export default function EditorsPick() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      {/* TITLE */}
      <div className="text-center mb-12">
        <h2 className="text-[24px] font-bold text-[#252B42]">
          EDITOR’S PICK
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          Problems trying to resolve the conflict between
        </p>
      </div>

      {/* GRID */}
      <div className="flex flex-col lg:grid lg:grid-cols-4 gap-4 lg:h-[520px]">

        {/* MEN */}
        <div className="col-span-2 relative overflow-hidden group">
          <img
            src={menImg}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />
          <button className="absolute bottom-5 left-5 bg-white px-6 py-2 text-sm font-semibold shadow">
            MEN
          </button>
        </div>

        {/* WOMEN */}
        <div className="col-span-1 relative overflow-hidden group">
          <img
            src={womenImg}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />
          <button className="absolute bottom-5 left-5 bg-white px-6 py-2 text-sm font-semibold shadow">
            WOMEN
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-1 flex flex-col gap-4">

          {/* ACCESSORIES */}
          <div className="flex-1 relative overflow-hidden group">
            <img
              src={accImg}
              className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />
            <button className="absolute bottom-4 left-4 bg-white px-4 py-1 text-xs font-semibold shadow">
              ACCESSORIES
            </button>
          </div>

          {/* KIDS */}
          <div className="flex-1 relative overflow-hidden group">
            <img
              src={kidsImg}
              className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />
            <button className="absolute bottom-4 left-4 bg-white px-4 py-1 text-xs font-semibold shadow">
              KIDS
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}