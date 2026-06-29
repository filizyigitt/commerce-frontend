import { useSelector }
from "react-redux";

import { Link }
from "react-router-dom";

export default function TopCategories(){

  const categories = useSelector(

    state => state.product.categories

  );

  const topCategories = [

    ...categories

  ]

  .sort(

    (a,b)=>

    b.rating - a.rating

  )

  .slice(0,5);

  return (

    <section className="
    max-w-7xl
    mx-auto
    px-4
    py-20
    ">

      <div className="
      grid
      grid-cols-1
      md:grid-cols-5
      gap-6
      ">

        {topCategories.map((category)=>(

          <Link

            key={category.id}

            to={`/shop/${
              category.gender === "k"
              ? "kadin"
              : "erkek"
            }/${
              category.code.split(":")[1]
            }/${
              category.id
            }`}

            className="
            group
            relative
            overflow-hidden
            rounded-xl
            "

          >

            <img

              src={category.img}

              alt={category.title}

              className="
              w-full
              h-[320px]
              object-cover
              group-hover:scale-105
              transition
              duration-300
              "

            />

            <div className="
            absolute
            inset-0
            bg-black/30
            flex
            items-end
            p-5
            ">

              <div>

                <h3 className="
                text-white
                text-2xl
                font-bold
                ">

                  {category.title}

                </h3>

                <p className="
                text-white
                text-sm
                ">

                  Rating:
                  {category.rating}

                </p>

              </div>

            </div>

          </Link>

        ))}

      </div>

    </section>

  );

}