import { useEffect, useState } from "react";
import { Redirect } from "react-router-dom";
import api from "../api/axios";


export default function PreviousOrders() {

const user = JSON.parse(
  localStorage.getItem("user")
);

if(!user){

  return <Redirect to="/login" />;

}
  const [orders,setOrders] =
  useState([]);

  const [openOrder,setOpenOrder] =

  useState(null);

  useEffect(() => {

  const fetchOrders = async () => {

    try {

      const response =
        await api.get("/orders");

      console.log("ORDERS:",response.data);

      setOrders(response.data);

    }

    catch(err){

      console.log(err);

    }

  };

  fetchOrders();

}, []);

  if(!user){

    return <Redirect to="/login" />;

  }

  return (

    <div className="
    bg-[#F5F5F5]
    min-h-screen
    py-10
    ">

      <div className="
      max-w-6xl
      mx-auto
      px-4
      ">

        <h1 className="
        text-4xl
        font-bold
        mb-8
        text-[#252B42]
        ">

          Siparişlerim

        </h1>

        {

          orders.length === 0 && (

            <div className="
            bg-white
            rounded-lg
            p-10
            text-center
            shadow-sm
            ">

              <h2 className="
              text-2xl
              font-semibold
              mb-3
              ">

                Henüz Sipariş Yok

              </h2>

              <p className="
              text-gray-500
              ">

                Verdiğiniz siparişler burada listelenecek.

              </p>

            </div>

          )

        }

        {

          orders.map(

            (order,index) => (

              <div

                key={order.id}

                className="
                bg-white
                rounded-lg
                shadow-sm
                border
                mb-6
                overflow-hidden
                "

              >

                {/* HEADER */}

                <div className="
                flex
                justify-between
                items-start
                p-6
                border-b
                ">

                  <div>

                    <p className="
                    text-gray-500
                    text-sm
                    ">

                      {

                        new Date(

                          order.orderDate

                        ).toLocaleDateString(

                          "tr-TR",

                          {

                            day:"numeric",

                            month:"long",

                            year:"numeric"

                          }

                        )

                      }

                    </p>

                    <p className="
                    mt-2
                    text-lg
                    font-semibold
                    ">

                      Toplam:

                      <span className="
                      text-[#F27A1A]
                      ml-1
                      ">

                        ₺

                        {

                          Number(

                            order.totalPrice

                          ).toFixed(2)

                        }

                      </span>

                    </p>

                  </div>

                  <button

                    onClick={() =>

                      setOpenOrder(

                        openOrder === index

                        ? null

                        : index

                      )

                    }

                    className="
                    bg-[#F27A1A]
                    text-white
                    px-6
                    py-2
                    rounded-md
                    font-medium
                    hover:opacity-90
                    "

                  >

                    {

                      openOrder === index

                      ? "Kapat"

                      : "Detaylar"

                    }

                  </button>

                </div>

                {/* PRODUCTS PREVIEW */}

                <div className="
                p-6
                ">

                  <p className="
                  text-gray-700
                  mb-4
                  ">

                    {

                      order.orderItems?.length

                    }

                    {" "}ürün sipariş edildi

                  </p>

                  <div className="
                  flex
                  gap-3
                  flex-wrap
                  ">


                 {order.orderItems?.map((item,index) => (

                    <img
                      key={item.id || index}
                      src={
                        item.product?.images?.[0]?.url ||
                        item.product?.image ||
                        "/placeholder.jpg"
                      }
                      alt={item.product?.name}
                      className="
                      w-20
                      h-20
                      object-cover
                      border
                      rounded
                      "
                    />

                  ))
                    } 

                  </div>

                </div>

                {/* DETAILS */}

                {

                  openOrder === index && (

                    <div className="
                    bg-[#FAFAFA]
                    border-t
                    p-6
                    ">

                      <h3 className="
                      text-xl
                      font-bold
                      mb-5
                      ">

                        Sipariş Detayı

                      </h3>

                      <div className="
                      overflow-x-auto
                      ">

                        <table className="
                        w-full
                        bg-white
                        rounded-lg
                        overflow-hidden
                        ">

                          <thead>

                            <tr className="
                            bg-gray-100
                            text-left
                            ">

                              <th className="
                              p-4
                              ">

                                Ürün

                              </th>

                              <th>

                                Adet

                              </th>

                              <th>

                                Detay

                              </th>

                            </tr>

                          </thead>

                          <tbody>

                            {

                              order.orderItems?.map(

                                (

                                  item,

                                  i

                                ) => (

                                  <tr

                                    key={i}

                                    className="
                                    border-t
                                    "

                                  >

                                    <td className="
                                    p-4
                                    ">

                                      {

                                        item.product?.name ||

                                        `Ürün #${product.product_id}`

                                      }

                                    </td>

                                    <td>

                                      {

                                        item.quantity

                                      }

                                    </td>

                                    <td>

                                      {

                                        item.product?.description || "-"

                                      }

                                    </td>

                                  </tr>

                                )

                              )

                            }

                          </tbody>

                        </table>

                      </div>

                      <div className="
                      mt-6
                      grid
                      md:grid-cols-2
                      gap-4
                      ">

                        <div className="
                        bg-white
                        p-4
                        rounded-lg
                        border
                        ">

                          <h4 className="
                          font-semibold
                          mb-2
                          ">

                            Kart Bilgisi

                          </h4>

                          <p>

                            {

                              order.card_name

                            }

                          </p>

                          <p>

                            **** **** ****

                            {

                              String(

                                order.card_no

                              ).slice(-4)

                            }

                          </p>

                        </div>

                        <div className="
                        bg-white
                        p-4
                        rounded-lg
                        border
                        ">

                          <h4 className="
                          font-semibold
                          mb-2
                          ">

                            Sipariş Bilgisi

                          </h4>

                          <p>

                            Toplam:

                            ₺

                            {

                              Number(

                                order.totalPrice

                              ).toFixed(2)

                            }

                          </p>

                          <p>

                            Ürün Sayısı:

                            {

                              order.orderItems?.length

                            }

                          </p>

                        </div>

                      </div>
                       {order.address && (

                    <div
                    className="
                    bg-gray-50
                    p-4
                    rounded
                    mb-4
                    ">

                    <h4
                    className="
                    font-semibold
                    mb-2
                    "
                    >

                    Teslimat Adresi

                    </h4>

                    <p>

                    {order.address.title}

                    </p>

                    <p>

                    {order.address.name}
                    {" "}
                    {order.address.surname}

                    </p>

                    <p>

                    {order.address.phone}

                    </p>

                    <p>

                    {order.address.city}

                    </p>

                    <p>

                    {order.address.district}

                    </p>

                    <p>

                    {order.address.neighborhood}

                    </p>

                    </div>

                    )}

                    </div>

                  )

                }

            </div>

            )

          )

        }

      </div>

    </div>

  );

}