import ProductCard from "./ProductCard.jsx";

export default function ProductList({

  products = [],

  showHeader = true,

  view = "grid",

}) {

  return (

    <section className="
    max-w-7xl
    mx-auto
    px-4
    md:px-6
    py-10
    ">

      {showHeader && (

        <div className="text-center mb-10">

          <p className="
          text-gray-400
          text-sm
          tracking-wide
          ">

            Featured Products

          </p>

          <h2 className="
          text-2xl
          md:text-3xl
          font-bold
          mt-2
          ">

            BESTSELLER PRODUCTS

          </h2>

        </div>

      )}

      <div

        className={

          view === "grid"

            ? `
              grid
              grid-cols-2
              md:grid-cols-3
              lg:grid-cols-4
              gap-4
            `

            : `
              flex
              flex-col
              gap-6
            `

        }

      >

        {products.map((item) => (

          <ProductCard

            key={item.id}

            product={item}

          />

        ))}

      </div>

    </section>

  );

}