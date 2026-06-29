export default function Pagination({

  totalProducts,

  productsPerPage,

  currentPage,

  setCurrentPage,

}) {

  const totalPages = Math.ceil(

    totalProducts / productsPerPage

  );

  const pages = [];

  for(

    let i = Math.max(1, currentPage - 2);

    i <= Math.min(totalPages, currentPage + 2);

    i++

  ){

    pages.push(i);

  }

  return (

    <div className="
    flex
    justify-center
    mt-14
    ">

      <div className="
      flex
      border
      rounded
      shadow-sm
      overflow-hidden
      ">

        {/* PREV */}

        <button

          onClick={() => {

            if(currentPage > 1){

              setCurrentPage(

                currentPage - 1

              );

            }

          }}

          className="
          px-5
          py-3
          border-r
          text-[#23A6F0]
          bg-white
          hover:bg-gray-50
          "

        >

          Prev

        </button>

        {/* PAGE NUMBERS */}

        {pages.map((page) => (

          <button

            key={page}

            onClick={() =>

              setCurrentPage(page)

            }

            className={`

              px-5

              py-3

              border-r

              text-sm

              font-semibold

              transition

              ${

                currentPage === page

                ? "bg-[#23A6F0] text-white"

                : "bg-white text-[#23A6F0]"

              }

            `}

          >

            {page}

          </button>

        ))}

        {/* NEXT */}

        <button

          onClick={() => {

            if(currentPage < totalPages){

              setCurrentPage(

                currentPage + 1

              );

            }

          }}

          className="
          px-5
          py-3
          text-[#23A6F0]
          bg-white
          hover:bg-gray-50
          "

        >

          Next

        </button>

      </div>

    </div>

  );

}