import {
Phone,
MapPin,
Send
}
from "lucide-react";

const cards = [

{
id:1,
icon:<Phone size={60}/>,
dark:false
},

{
id:2,
icon:<MapPin size={60}/>,
dark:true
},

{
id:3,
icon:<Send size={60}/>,
dark:false
}

];

export default function AboutSupport(){

  return (

    <section className="
    py-20
    ">

      <div className="
      max-w-7xl
      mx-auto
      px-4
      ">

        {/* TITLE */}

        <div className="
        text-center
        mb-20
        ">

          <p className="
          font-bold
          mb-4
          ">

            VISIT OUR OFFICE

          </p>

          <h2 className="
          text-5xl
          md:text-6xl
          font-bold
          text-[#252B42]
          leading-tight
          max-w-3xl
          mx-auto
          ">

            We help small
            businesses
            with big ideas

          </h2>

        </div>

        {/* CARDS */}

        <div className="
        grid
        grid-cols-1
        lg:grid-cols-3
        gap-8
        ">

          {cards.map((card)=>(

            <div
              key={card.id}
              className={`
              py-20
              px-10
              text-center
              flex
              flex-col
              items-center
              transition
              hover:-translate-y-2
              ${card.dark
                ? "bg-[#252B42] text-white"
                : "bg-white text-[#252B42]"
              }
              `}
            >

              <div className="
              text-[#23A6F0]
              mb-8
              ">

                {card.icon}

              </div>

              <p className="
              font-bold
              mb-2
              ">

                georgia.young@example.com

              </p>

              <p className="
              font-bold
              mb-6
              ">

                georgia.young@ple.com

              </p>

              <h3 className="
              text-2xl
              font-bold
              mb-8
              ">

                Get Support

              </h3>

              <button className="
              border
              border-[#23A6F0]
              text-[#23A6F0]
              px-8
              py-3
              rounded-full
              font-semibold
              hover:bg-[#23A6F0]
              hover:text-white
              transition
              ">

                Submit Request

              </button>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}