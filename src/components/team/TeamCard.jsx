import {
FaFacebookF,
FaInstagram,
FaTwitter
}
from "react-icons/fa";

export default function TeamCard({
member
}) {

  return (

    <div className="
    bg-white
    overflow-hidden
    group
    transition
    duration-300
    hover:shadow-xl
    ">

      {/* IMAGE */}

      <div className="
      overflow-hidden
      ">

        <img
          src={member.image}
          alt=""
          className="
          w-full
          h-[320px]
          md:h-[360px]
          object-cover
          transition
          duration-500
          group-hover:scale-105
          "
        />

      </div>

      {/* CONTENT */}

      <div className="
      text-center
      py-8
      px-4
      ">

        <h3 className="
        text-2xl
        font-bold
        text-[#252B42]
        mb-3
        ">

          {member.name}

        </h3>

        <p className="
        text-[#737373]
        font-semibold
        mb-6
        ">

          {member.role}

        </p>

        {/* SOCIALS */}

        <div className="
        flex
        justify-center
        gap-6
        text-[#23A6F0]
        text-2xl
        ">

          <a href="#">
            <FaFacebookF/>
          </a>

          <a href="#">
            <FaInstagram/>
          </a>

          <a href="#">
            <FaTwitter/>
          </a>

        </div>

      </div>

    </div>

  );

}