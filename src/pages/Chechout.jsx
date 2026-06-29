import { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";

export default function Checkout() {

  const history = useHistory();

  const [addresses, setAddresses] =
    useState([]);

  const [cards, setCards] =
    useState([]);

  const [selectedAddress,
    setSelectedAddress] = useState("");

  const [selectedCard,
    setSelectedCard] = useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    fetchCheckoutData();

  }, []);

  const fetchCheckoutData = async () => {

    try {

      const addressResponse =
        await api.get(
          "/user/address"
        );

      const cardResponse =
        await api.get(
          "/user/card"
        );

      setAddresses(
        addressResponse.data
      );

      setCards(
        cardResponse.data
      );

    }

    catch(err){

      console.log(err);

    }

  };

  const completeOrder = async () => {

    if(
      !selectedAddress ||
      !selectedCard
    ){

      toast.error(
        "Lütfen adres ve kart seçiniz"
      );

      return;
    }

    try {

      setLoading(true);

      await api.post(

        "/orders",

        {

          addressId:
            selectedAddress,

          cardId:
            selectedCard

        }

      );

      toast.success(
        "Sipariş başarıyla oluşturuldu"
      );

      history.push(
        "/order-success"
      );

    }

    catch(err){

      console.log(err);

      toast.error(
        "Sipariş oluşturulamadı"
      );

    }

    finally{

      setLoading(false);

    }

  };

  return (

    <div className="
    max-w-5xl
    mx-auto
    px-4
    py-12
    ">

      <h1 className="
      text-3xl
      font-bold
      mb-10
      ">

        Checkout

      </h1>

      <div className="
      grid
      lg:grid-cols-2
      gap-8
      ">

        {/* ADDRESS */}

        <div className="
        bg-white
        p-6
        rounded-lg
        shadow
        ">

          <h2 className="
          text-2xl
          font-semibold
          mb-6
          ">

            Teslimat Adresi

          </h2>

          <div className="space-y-4">

            {

              addresses.map(address => (

                <label

                  key={address.id}

                  className="
                  block
                  border
                  rounded-lg
                  p-4
                  cursor-pointer
                  "

                >

                  <input

                    type="radio"

                    name="address"

                    value={address.id}

                    checked={

                      selectedAddress
                      ===
                      address.id

                    }

                    onChange={() =>

                      setSelectedAddress(
                        address.id
                      )

                    }

                    className="mr-3"

                  />

                  <strong>

                    {address.title}

                  </strong>

                  <p>

                    {address.name}
                    {" "}
                    {address.surname}

                  </p>

                  <p>

                    {address.city}
                    {" / "}
                    {address.district}

                  </p>

                  <p>

                    {address.neighborhood}

                  </p>

                </label>

              ))

            }

          </div>

        </div>

        {/* CARD */}

        <div className="
        bg-white
        p-6
        rounded-lg
        shadow
        ">

          <h2 className="
          text-2xl
          font-semibold
          mb-6
          ">

            Ödeme Yöntemi

          </h2>

          <div className="space-y-4">

            {

              cards.map(card => (

                <label

                  key={card.id}

                  className="
                  block
                  border
                  rounded-lg
                  p-4
                  cursor-pointer
                  "

                >

                  <input

                    type="radio"

                    name="card"

                    value={card.id}

                    checked={

                      selectedCard
                      ===
                      card.id

                    }

                    onChange={() =>

                      setSelectedCard(
                        card.id
                      )

                    }

                    className="mr-3"

                  />

                  <strong>

                    **** **** ****

                    {

                      card.cardNo
                      ?.slice(-4)

                    }

                  </strong>

                  <p>

                    {card.nameOnCard}

                  </p>

                  <p>

                    {

                      card.expireMonth

                    }

                    /

                    {

                      card.expireYear

                    }

                  </p>

                </label>

              ))

            }

          </div>

        </div>

      </div>

      <button

        onClick={completeOrder}

        disabled={loading}

        className="
        mt-10
        w-full
        bg-[#23A6F0]
        text-white
        py-4
        rounded-lg
        font-semibold
        "

      >

        {

          loading

          ?

          "Sipariş Oluşturuluyor..."

          :

          "Siparişi Tamamla"

        }

      </button>

    </div>

  );

}