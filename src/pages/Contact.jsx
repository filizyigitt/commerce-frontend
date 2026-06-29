export default function Contact() {

  const offices = [
    {
      city:"Paris",
      address:"1901 Thorn ridge Cir.",
    },
    {
      city:"New York",
      address:"2715 Ash Dr. San Jose.",
    },
    {
      city:"Berlin",
      address:"4140 Parker Rd.",
    },
    {
      city:"London",
      address:"3517 W. Gray St. Utica.",
    },
  ];

  return (

    <section className="
    py-10
    md:py-20
    px-4
    ">

      <div className="
      max-w-7xl
      mx-auto
      overflow-hidden
      rounded-md
      relative
      ">

        {/* BACKGROUND IMAGE */}

        <img
          src="src\assets\images\shop-hero-1-product-slide-1.jpg"
          alt=""
          className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          "
        />

        {/* DARK OVERLAY */}

        <div className="
        absolute
        inset-0
        bg-gradient-to-r
        from-[#014E63]/95
        via-[#016B84]/80
        to-transparent
        "></div>

        {/* CONTENT */}

        <div className="
        relative
        z-10
        grid
        grid-cols-1
        lg:grid-cols-2
        min-h-[650px]
        ">

          {/* LEFT */}

          <div className="
          flex
          flex-col
          justify-center
          px-8
          md:px-16
          py-16
          text-white
          ">

            <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            mb-6
            ">

              CONTACT US

            </h2>

            <p className="
            text-white/80
            leading-7
            max-w-md
            mb-10
            ">

              Problems trying to resolve the conflict
              between the two major realms of Classical
              physics: Newtonian mechanics

            </p>

            <a
              href="
mailto:yourmail@example.com
"
              className="
              bg-[#23A6F0]
              w-fit
              px-8
              py-4
              rounded
              font-semibold
              hover:bg-[#1b8cd1]
              transition
              "
            >

              CONTACT US

            </a>

          </div>


          {/* RIGHT */}

          <div className="
          flex
          items-center
          justify-center
          px-8
          py-16
          ">

            <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            gap-10
            text-white
            ">

              {offices.map((office,index)=>(

                <div key={index}>

                  <h3 className="
                  text-2xl
                  font-bold
                  mb-4
                  ">

                    {office.city}

                  </h3>

                  <p className="mb-3">

                    {office.address}

                  </p>

                  <p className="mb-2">

                    75000 Paris

                  </p>

                  <p className="mb-2">

                    Phone:
                    +451 215 215

                  </p>

                  <p>

                    Fax:
                    +451 215 215

                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}