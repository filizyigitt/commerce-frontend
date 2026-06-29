import { useState } from "react";

import {

  ChevronLeft,

  ChevronRight

} from "lucide-react";

export default function ProductGallery({

  product

}) {

  const gallery =

    product.images?.length

    ? product.images

    : [];

  const [current, setCurrent] =

    useState(0);

  const next = () => {

    setCurrent(

      prev =>

      prev === gallery.length - 1

      ? 0

      : prev + 1

    );

  };

  const prev = () => {

    setCurrent(

      prev =>

      prev === 0

      ? gallery.length - 1

      : prev - 1

    );

  };

  return (

    <div className="flex-1">

      {/* MAIN IMAGE */}

      <div className="
      relative
      bg-white
      h-[350px]
      md:h-[500px]
      flex
      items-center
      justify-center
      ">

        <img

          src={gallery[current]?.url}

          alt={product.name}

          className="
          w-full
          h-full
          object-contain
          "

        />

        {/* LEFT */}

        <button

          onClick={prev}

          className="
          absolute
          left-4
          bg-white
          rounded-full
          p-2
          shadow
          "

        >

          <ChevronLeft/>

        </button>

        {/* RIGHT */}

        <button

          onClick={next}

          className="
          absolute
          right-4
          bg-white
          rounded-full
          p-2
          shadow
          "

        >

          <ChevronRight/>

        </button>

      </div>

      {/* THUMBNAILS */}

      <div className="
      flex
      gap-3
      mt-4
      overflow-auto
      ">

        {gallery.map((img, i) => (

          <img

            key={img.index}

            src={img.url}

            alt=""

            onClick={() => setCurrent(i)}

            className={`

            w-20

            h-20

            border

            cursor-pointer

            object-cover

            ${

              current === i

              ? "border-blue-500"

              : ""

            }

            `}

          />

        ))}

      </div>

    </div>

  );

}