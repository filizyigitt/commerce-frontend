import { useSelector, useDispatch } from "react-redux";
import { setCart } from "../store/actions/shoppingCartActions";
import { Link } from "react-router-dom";
import {

  fetchCart,

  removeCartItem

} from "../store/actions/shoppingCartActions";
import { useEffect } from "react";

import {

  updateCartItem

} from "../store/actions/shoppingCartActions";

export default function Cart() {

  const dispatch = useDispatch();

  const cart = useSelector(
    state => state.shoppingCart.cart
  );

const increaseCount = (

  item

) => {

  dispatch(

    updateCartItem(

      item.id,

      item.quantity + 1

    )

  );

};
const decreaseCount = (

  item

) => {

  if(item.quantity === 1){

    dispatch(

      removeCartItem(item.id)

    );

    return;
  }

  dispatch(

    updateCartItem(

      item.id,

      item.quantity - 1

    )

  );

};

  const removeProduct = (

  cartItemId

) => {

  dispatch(

    removeCartItem(

      cartItemId
    )

  );

};

  const toggleChecked = (productId) => {

    const updatedCart = cart.map(item =>

      item.product.id === productId

        ? {
            ...item,
            checked: !item.checked
          }

        : item

    );

    dispatch(
      setCart(updatedCart)
    );

  };

  const productsTotal = cart.reduce(

    (sum, item) =>

      sum +

      item.product.price *

      item.quantity,

    0

  );

  const shippingPrice =

    productsTotal > 1500

      ? 0

      : 29.99;

  const discount =

    productsTotal > 500

      ? 50

      : 0;

  const grandTotal =

    productsTotal +
    shippingPrice -
    discount;

    useEffect(() => {

  dispatch(

    fetchCart()

  );

}, []);

  return (

    <div className="
      max-w-7xl
      mx-auto
      px-4
      py-10
    ">

      <h1 className="
      text-3xl
      font-bold
      mb-8
      ">
        Sepetim ({cart.length} Ürün)
      </h1>

      <div className="
      grid
      grid-cols-1
      lg:grid-cols-[1fr_340px]
      gap-8
      ">

        {/* LEFT */}

        <div className="space-y-5">

          {cart.length === 0 ? (

            <div className="
            border
            rounded-lg
            p-10
            bg-white
            text-center
            ">
              Sepetiniz boş.
            </div>

          ) : (

            cart.map(item => (

              <div

                key={item.id}

                className="
                bg-white
                border
                rounded-lg
                p-5
                flex
                flex-col
                md:flex-row
                md:items-center
                gap-5
                "

              >

                {/* CHECKBOX */}

                <input

                  type="checkbox"

                  checked={item.checked}

                  onChange={() =>

                    toggleChecked(

                      item.product.id

                    )

                  }

                  className="
                  w-5
                  h-5
                  accent-[#23A6F0]
                  "

                />

                {/* IMAGE */}

                <img

                  src={item.product.images?.[0]?.url}

                  alt={item.product.name}

                  className="
                  w-28
                  h-28
                  object-cover
                  rounded
                  border
                  "

                />

                {/* INFO */}

                <div className="flex-1">

                  <h3 className="
                  font-semibold
                  text-lg
                  ">
                    {item.product.name}
                  </h3>

                  <p className="
                  text-gray-500
                  text-sm
                  mt-2
                  ">
                    {item.product.description}
                  </p>

                </div>

                {/* COUNT */}

                <div className="
                flex
                items-center
                border
                rounded
                overflow-hidden
                ">

                  <button

                      onClick={() =>

                        decreaseCount(item)

                      }

                    className="
                    px-4
                    py-2
                    hover:bg-gray-100
                    "

                  >

                    -

                  </button>

                  <span className="
                  px-4
                  font-semibold
                  ">
                    {item.quantity}
                  </span>

                  <button

                    onClick={() =>

                      increaseCount(item)

                    }

                    className="
                    px-4
                    py-2
                    hover:bg-gray-100
                    "

                  >

                    +

                  </button>

                </div>

                {/* PRICE */}

                <div className="
                text-xl
                font-bold
                text-[#23A6F0]
                min-w-[120px]
                text-center
                ">

                  ₺{

                    (
                      item.product.price *
                      item.quantity

                    ).toFixed(2)

                  }

                </div>

                {/* DELETE */}

                <button

                  onClick={() =>

                    removeProduct(

                      item.id

                    )

                  }

                  className="
                  text-red-500
                  font-semibold
                  hover:text-red-700
                  "

                >

                  Sil

                </button>

              </div>

            ))

          )}

        </div>

        {/* RIGHT */}

        <div className="
        sticky
        top-6
        h-fit
        ">

          <div className="
          border
          rounded-lg
          bg-white
          p-6
          shadow-sm
          ">

            <h2 className="
            text-2xl
            font-bold
            mb-6
            ">
              Sipariş Özeti
            </h2>

            <div className="
            space-y-4
            text-gray-700
            ">

              <div className="
              flex
              justify-between
              ">
                <span>
                  Ürün Toplamı
                </span>

                <span>
                  ₺{productsTotal.toFixed(2)}
                </span>
              </div>

              <div className="
              flex
              justify-between
              ">
                <span>
                  Kargo
                </span>

                <span>
                  ₺{shippingPrice.toFixed(2)}
                </span>
              </div>

              <div className="
              flex
              justify-between
              text-green-600
              ">
                <span>
                  İndirim
                </span>

                <span>
                  -₺{discount.toFixed(2)}
                </span>
              </div>

              <hr />

              <div className="
              flex
              justify-between
              text-xl
              font-bold
              ">
                <span>
                  Toplam
                </span>

                <span>
                  ₺{grandTotal.toFixed(2)}
                </span>
              </div>

            </div>


          <Link to="/create-order">
            <button
              className="
              w-full
              mt-8
              bg-[#23A6F0]
              text-white
              py-3
              rounded-md
              font-semibold
              hover:opacity-90
              "
            >

              Create Order

            </button>
          </Link> 

          </div>

        </div>

      </div>

    </div>

  );

}