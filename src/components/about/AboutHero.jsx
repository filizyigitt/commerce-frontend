import {
FaTwitter,
FaFacebookSquare,
FaInstagram,
FaLinkedin
}
from "react-icons/fa";

import family from "../../assets/images/technology 1.png";

export default function AboutHero(){

  return (

    <section className="
    py-10
    md:py-20
    ">

      <div className="
      max-w-7xl
      mx-auto
      px-4
      grid
      grid-cols-1
      lg:grid-cols-2
      items-center
      gap-10
      ">

        {/* LEFT */}

        <div className="
        text-center
        lg:text-left
        ">

          <p className="
          font-bold
          tracking-wide
          text-sm
          mb-8
          ">

            CONTACT US

          </p>

          <h1 className="
          text-5xl
          md:text-7xl
          font-bold
          text-[#252B42]
          leading-tight
          mb-8
          ">

            Get in touch
            today!

          </h1>

          <p className="
          text-[#737373]
          text-xl
          leading-9
          max-w-md
          mx-auto
          lg:mx-0
          mb-10
          ">

            We know how large
            objects will act,
            but things on a
            small scale just
            do not act that way.

          </p>

          <div className="
          space-y-4
          text-3xl
          font-bold
          text-[#252B42]
          mb-10
          ">

            <p>
              Phone : +451 215 215
            </p>

            <p>
              Fax : +451 215 215
            </p>

          </div>

          {/* SOCIALS */}

          <div className="
          flex
          justify-center
          lg:justify-start
          gap-6
          text-[#252B42]
          text-3xl
          ">

            <FaTwitter/>

            <FaFacebookSquare/>

            <FaInstagram/>

            <FaLinkedin/>

          </div>

        </div>

        {/* RIGHT */}
            <div className="
            relative
            flex
            justify-center
            items-center
            min-h-[600px]
            ">

            {/* BIG PINK CIRCLE */}

            <div className="
            absolute
            w-[420px]
            h-[420px]
            bg-pink-100
            rounded-full
            top-10
            right-10
            z-0
            "></div>

            {/* SMALL PINK */}

            <div className="
            absolute
            w-10
            h-10
            bg-pink-200
            rounded-full
            top-0
            left-10
            z-0
            "></div>

            {/* PURPLE DOT */}

            <div className="
            absolute
            w-4
            h-4
            bg-purple-400
            rounded-full
            top-1/2
            left-0
            z-0
            "></div>

            {/* LIGHT PINK DOT */}

            <div className="
            absolute
            w-6
            h-6
            bg-pink-200
            rounded-full
            bottom-20
            right-0
            z-0
            "></div>

            {/* IMAGE */}

            <img
                src={family}
                alt=""
                className="
                relative
                z-10
                w-full
                max-w-[650px]
                object-contain
                "
            />

            </div>

      </div>

    </section>

  );

}