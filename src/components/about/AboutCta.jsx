import { ArrowDown } from "lucide-react";

export default function AboutCTA(){

  return (

    <section className="
    py-24
    text-center
    ">

      <div className="
      max-w-4xl
      mx-auto
      px-4
      ">

        <ArrowDown
          size={70}
          className="
          mx-auto
          text-[#23A6F0]
          mb-8
          "
        />

        <p className="
        font-bold
        mb-6
        ">

          WE Can't WAIT TO MEET YOU

        </p>

        <h2 className="
        text-6xl
        font-bold
        text-[#252B42]
        mb-10
        ">

          Let’s Talk

        </h2>

        <button className="
        bg-[#23A6F0]
        text-white
        px-10
        py-4
        rounded
        font-semibold
        hover:bg-[#1b8cd1]
        transition
        ">

          Try it free now

        </button>

      </div>

    </section>

  );

}