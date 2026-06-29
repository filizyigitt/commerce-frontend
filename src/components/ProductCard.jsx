import {

  FaShoppingCart,

  FaHeart,

  FaEye

} from "react-icons/fa";

import { Link } from "react-router-dom";

import {

  setFavorites

} from "../store/actions/shoppingCartActions";

import {

  addFavorite,

  removeFavorite

} from "../store/actions/shoppingCartActions";

import {

  addToCart

} from "../store/actions/shoppingCartActions";

import {

  useDispatch,

  useSelector

} from "react-redux";

export default function ProductCard({

  product

}){

  
  if(!product || !product.name){
  return null;
}

  const dispatch = useDispatch();

  const cart = useSelector(

    state => state.shoppingCart.cart

  );

  const favorites = useSelector(

    state => state.shoppingCart.favorites

  );

 const handleAddToCart = () => {

  dispatch(

    addToCart(

      product.id,

      1

    )

  );

};

const isFavorite = favorites.some(

  item =>

    item.product?.id === product.id ||

    item.id === product.id

);

const isFav = isFavorite;

const toggleFavorite = () => {

  if(isFavorite){

    dispatch(

      removeFavorite(product.id)

    );

  }

  else{

    dispatch(

      addFavorite(product.id)

    );

  }

};


const slug = product.name
  ?.toLowerCase()
  ?.replaceAll("%", "")
  ?.replaceAll(" ", "-");

  const categories = useSelector(
  state => state.product.categories
);

 const category = product.category;

const gender =

  category?.gender === "K"

  ? "kadin"

  : "erkek";

  const categoryName = category?.code;

  return (

    <div className="
    group
    text-center
    ">

    <Link
      to={`/shop/${gender}/${categoryName}/${category?.id}/${slug}/${product.id}`}
    >
        <div className="
        relative
        bg-[#F5F5F5]
        h-[240px]
        overflow-hidden
        flex
        items-center
        justify-center
        ">

          <img

            src={product.images?.[0]?.url}

            alt={product.name}

            className="
            w-full
            h-full
            object-contain
            transition
            duration-300
            group-hover:scale-105
            "

          />

          {/* ICONS */}

          <div className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          gap-3
          opacity-0
          group-hover:opacity-100
          transition
          ">

            <button

              onClick={(e) => {

                e.preventDefault();

                handleAddToCart();

              }}

              className="
              bg-white
              p-3
              rounded-full
              shadow
              "

            >

              <FaShoppingCart />

            </button>

            <button

              onClick={(e) => {

                e.preventDefault();

                toggleFavorite();

              }}

              className={`
              p-3
              rounded-full
              shadow
              ${

                isFav

                  ? "bg-red-500 text-white"

                  : "bg-white"

              }
              `}

            >

              <FaHeart />

            </button>

            <button

              onClick={(e) => {

                e.preventDefault();

                alert("Preview");

              }}

              className="
              bg-white
              p-3
              rounded-full
              shadow
              "

            >

              <FaEye />

            </button>

          </div>

        </div>

      </Link>

      {/* CONTENT */}

      <div className="mt-5">

        <h3 className="
        text-sm
        font-bold
        text-[#252B42]
        ">

          {product.name}

        </h3>

        <p className="
        text-sm
        text-[#737373]
        mt-2
        ">

          English Department

        </p>

        {/* PRICE */}

        <div className="
        flex
        justify-center
        gap-2
        mt-3
        text-sm
        font-bold
        ">

          <span className="
          text-[#BDBDBD]
          line-through
          ">

            $16.48

          </span>

          <span className="
          text-[#23856D]
          ">

            ${product.price}

          </span>

        </div>

        {/* COLORS */}

        <div className="
        flex
        justify-center
        gap-2
        mt-3
        ">

          <span className="
          w-4
          h-4
          rounded-full
          bg-[#23A6F0]
          " />

          <span className="
          w-4
          h-4
          rounded-full
          bg-[#23856D]
          " />

          <span className="
          w-4
          h-4
          rounded-full
          bg-[#E77C40]
          " />

          <span className="
          w-4
          h-4
          rounded-full
          bg-[#252B42]
          " />

        </div>

      </div>

    </div>

  );

}