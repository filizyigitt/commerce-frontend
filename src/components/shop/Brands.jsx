import logo1 from "../../assets/shop/md-2.png";
import logo2 from "../../assets/shop/md-2 (1).png";
import logo3 from "../../assets/shop/md-2 (2).png";
import logo4 from "../../assets/shop/md-2 (3).png";
import logo5 from "../../assets/shop/md-2 (4).png";
import logo6 from "../../assets/shop/md-2 (5).png";

export default function Brands() {

  const logos = [
    logo1,
    logo2,
    logo3,
    logo4,
    logo5,
    logo6
  ];

  return (

    <section className="bg-[#FAFAFA] py-14">

      <div className="
      max-w-7xl
      mx-auto
      px-6
      flex
      flex-wrap
      justify-center
      md:justify-between
      items-center
      gap-8
      ">

        {logos.map((logo,index)=>(

          <img
            key={index}
            src={logo}
            alt=""
            className="
            h-8
            md:h-12
            object-contain
            opacity-60
            hover:opacity-100
            transition
            "
          />

        ))}

      </div>

    </section>

  );

}