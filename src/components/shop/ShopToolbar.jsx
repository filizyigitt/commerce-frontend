import {

  LayoutGrid,

  List,


} from "lucide-react";

export default function ShopToolbar({

  setView,

  setSort,

  setGender

}) {

  return (

    <div className="
    flex
    flex-col
    lg:flex-row
    lg:items-center
    justify-between
    gap-5
    mt-10
    mb-8
    ">

      {/* LEFT */}

      <span className="
      text-sm
      text-gray-500
      ">

        Showing all 12 results

      </span>

      {/* CENTER */}

      <div className="
      flex
      items-center
      gap-3
      ">

        <span className="
        text-sm
        text-gray-500
        ">

          Views:

        </span>

        <button

          onClick={() => setView("grid")}

          className="
          border
          p-2
          rounded
          hover:bg-gray-100
          transition
          "

        >

          <LayoutGrid size={18} />

        </button>

        <button

          onClick={() => setView("list")}

          className="
          border
          p-2
          rounded
          hover:bg-gray-100
          transition
          "

        >

          <List size={18} />

        </button>

      </div>

      {/* RIGHT */}

      <div className="
      flex
      items-center
      gap-3
      ">

        {/* SORT */}

        <select

          onChange={(e) =>

            setSort(

              e.target.value

            )

          }

          className="
          border
          px-4
          py-2
          rounded
          text-sm
          text-gray-600
          outline-none
          "

        >

          <option value="">

            Popüler ürünler

          </option>

          <option value="price,asc">

            Fiyata göre artan

          </option>

          <option value="price,desc">

            Fiyata göre azalan

          </option>

          <option value="rating,asc">

            En yüksek puanlı 

          </option>

          <option value="rating,desc">

            En düşük puanlı

          </option>

        </select>


      </div>

    </div>

  );

}