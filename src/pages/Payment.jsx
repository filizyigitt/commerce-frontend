import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useHistory, useLocation } from "react-router-dom";
import api from "../api/axios";
import {
  resetCart,
  fetchCart,
  fetchCards,
  addCard,
  updateCard,
  deleteCard
} from "../store/actions/shoppingCartActions";

export default function Payment() {

  const cart = useSelector(
    state => state.shoppingCart.cart
  ) || [];

  const cards = useSelector(
  state => state.shoppingCart.cards
);
console.log("CARDS =>", cards);


  const [showForm,setShowForm] =
  useState(false);

  const [selectedCard,setSelectedCard] =
  useState(null);

  const [editingId,setEditingId] =
  useState(null);

  const [threeDSecure,setThreeDSecure] =
  useState(false);

  const location = useLocation();

  const selectedAddress = location.state?.selectedAddress;

const [formData,setFormData] =
useState({

  cardNo:"",
  expireMonth:"",
  expireYear:"",
  nameOnCard:"",
  cvv:""

});
    const history = useHistory();
    const dispatch = useDispatch();

const handlePayment = async () => {

  if (!selectedCard) {

    alert("Lütfen bir kart seçiniz");

    return;

  }

  try {

    await api.post(

      "/orders",

      {

        addressId: selectedAddress.id,

        cardId: selectedCard

      }

    );

    dispatch(fetchCart());



    dispatch(resetCart());

    alert(
      "🎉 Siparişiniz başarıyla oluşturuldu."
    );

    history.push(
      "/order-success"
    );

  }

  catch (err) {

    console.log(err);

    alert(
      "Sipariş oluşturulamadı."
    );

  }

};
useEffect(() => {

  dispatch(fetchCards());

}, [dispatch]);
  const saveCard = (e) => {

    e.preventDefault();

    if(formData.cardNo.length !== 16){

      alert(
        "Kart numarası 16 haneli olmalıdır"
      );

      return;
    }

    if(!formData.nameOnCard){

      alert(
        "Kart sahibi gerekli"
      );

      return;
    }

    if(!formData.expireMonth){

      alert(
        "Ay seçiniz"
      );

      return;
    }

    if(!formData.expireYear){

      alert(
        "Yıl seçiniz"
      );

      return;
    }

    if(formData.cvv.length !== 3){

      alert(
        "CVV 3 haneli olmalıdır"
      );

      return;
    }

if(editingId){
  console.log("FORM DATA:", formData);

  dispatch(

    updateCard({

      id: editingId,

      ...formData

    })

  );

  setEditingId(null);

}

else{

  dispatch(

    addCard(formData)

  );

}
    setFormData({

      cardNo:"",
      expireMonth:"",
      expireYear:"",
      nameOnCard:"",
      cvv:""

    });

    setShowForm(false);

  };

const removeCard = (id) => {

  dispatch(

    deleteCard(id)

  );

};

  const editCard = (card) => {

setFormData({

  cardNo:card.cardNo,
  expireMonth:card.expireMonth,
  expireYear:card.expireYear,
  nameOnCard:card.nameOnCard,
  cvv:""

});

    setEditingId(card.id);

    setShowForm(true);

    window.scrollTo({

      top:0,

      behavior:"smooth"

    });

  };

const productsTotal = cart.reduce(

  (total,item) =>

    total +

    Number(item.product?.price || 0) *

    Number(item.quantity || 0),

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

  return (

    <div className="
    max-w-7xl
    mx-auto
    px-4
    py-10
    ">

      <div className="
      grid
      lg:grid-cols-[1fr_320px]
      gap-8
      ">

        <div>

          <div className="
          flex
          justify-between
          items-center
          mb-8
          ">

            <h1 className="
            text-4xl
            font-bold
            ">

              Kart Bilgileri

            </h1>

            <button

              onClick={() => {

                setEditingId(null);

                setShowForm(
                  !showForm
                );

              }}

              className="
              text-[#23A6F0]
              font-semibold
              text-lg
              "

            >

              + Yeni Kart Ekle

            </button>

          </div>

          {showForm && (

            <form

              onSubmit={saveCard}

              className="
              bg-white
              border
              rounded-xl
              p-6
              shadow-sm
              mb-8
              "

            >

              <div className="
              grid
              gap-4
              ">

                <input

                  placeholder="Kart Numarası"

                  maxLength={16}

                  value={
                    formData.cardNo
                  }

                  onChange={(e)=>{

                    const value =

                      e.target.value
                      .replace(/\D/g,"");

                    setFormData({

                      ...formData,

                      cardNo:value

                    });

                  }}

                  className="
                  border
                  rounded-lg
                  p-3
                  "

                />

                <input

                  placeholder="Kart Sahibi"

                  value={
                    formData.nameOnCard
                  }

                  onChange={(e)=>{

                    const value =

                      e.target.value
                      .replace(
                        /[^a-zA-ZğüşöçıİĞÜŞÖÇ\s]/g,
                        ""
                      );

                    setFormData({

                      ...formData,

                      nameOnCard:value

                    });

                  }}

                  className="
                  border
                  rounded-lg
                  p-3
                  "

                />

                <div className="
                grid
                grid-cols-3
                gap-4
                ">

                  <select

                    value={
                      formData.expireMonth
                    }

                    onChange={(e)=>

                      setFormData({

                        ...formData,

                        expireMonth:
                        e.target.value

                      })

                    }

                    className="
                    border
                    rounded-lg
                    p-3
                    "

                  >

                    <option value="">
                      Ay
                    </option>

                    {

                      Array.from(

                        {length:12},

                        (_,i)=>(

                          <option
                            key={i+1}
                            value={i+1}
                          >

                            {i+1}

                          </option>

                        )

                      )

                    }

                  </select>

                  <select

                    value={
                      formData.expireYear
                    }

                    onChange={(e)=>

                      setFormData({

                        ...formData,

                        expireYear:
                        e.target.value

                      })

                    }

                    className="
                    border
                    rounded-lg
                    p-3
                    "

                  >

                    <option value="">
                      Yıl
                    </option>

                    {

                      Array.from(

                        {length:10},

                        (_,i)=>(

                          <option
                            key={2026+i}
                            value={2026+i}
                          >

                            {2026+i}

                          </option>

                        )

                      )

                    }

                  </select>

                  <input

                    placeholder="CVV"

                    maxLength={3}

                    value={
                      formData.cvv
                    }

                    onChange={(e)=>{

                      const value =

                        e.target.value
                        .replace(
                          /\D/g,
                          ""
                        );

                      setFormData({

                        ...formData,

                        cvv:value

                      });

                    }}

                    className="
                    border
                    rounded-lg
                    p-3
                    "

                  />

                </div>

                <label className="
                flex
                items-center
                gap-2
                ">

                  <input

                    type="checkbox"

                    checked={
                      threeDSecure
                    }

                    onChange={()=>

                      setThreeDSecure(

                        !threeDSecure

                      )

                    }

                  />

                  3D Secure ile ödemek istiyorum

                </label>

                <button

                  className="
                  bg-[#23A6F0]
                  text-white
                  py-3
                  rounded-lg
                  font-semibold
                  "

                >

                  {

                    editingId

                    ? "Kartı Güncelle"

                    : "Kartı Kaydet"

                  }

                </button>

              </div>

            </form>

          )}

          <div className="
          grid
          md:grid-cols-2
          gap-6
          ">

            {cards.map(card => (

              <div

                key={card.id}

                onClick={() =>
                  setSelectedCard(
                    card.id
                  )
                }

                className={`
                border-2
                rounded-xl
                p-6
                bg-white
                shadow-sm
                cursor-pointer
                transition

                ${
                  selectedCard === card.id

                  ? "border-[#23A6F0]"

                  : "border-gray-200"
                }
                `}

              >

                <h3 className="
                font-bold
                text-lg
                mb-4
                ">

                  {

                    card.nameOnCard

                  }

                </h3>

                <p className="
                text-lg
                tracking-widest
                mb-3
                ">

                  **** **** ****

                  {String(card.cardNo || "").slice(-4)}

                </p>

                  <p className="text-gray-500 mb-5">

                    {card.expireMonth}/{card.expireYear}

                  </p>

                <div className="
                flex
                items-center
                gap-5
                ">

                  <button

                    onClick={(e)=>{

                      e.stopPropagation();

                      editCard(card);

                    }}

                    className="
                    text-[#23A6F0]
                    font-medium
                    "

                  >

                    Düzenle

                  </button>

                  <button

                    onClick={(e)=>{

                      e.stopPropagation();

                      removeCard(
                        card.id
                      );

                    }}

                    className="
                    text-red-500
                    font-medium
                    "

                  >

                    Sil

                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

        <div>

          <div className="
          border
          rounded-xl
          p-6
          bg-white
          sticky
          top-6
          ">

            <h2 className="
            text-3xl
            font-bold
            mb-6
            ">

              Sipariş Özeti

            </h2>

            <div className="
            space-y-4
            ">

              <div className="
              flex
              justify-between
              ">

                <span>
                  Ürün Toplamı
                </span>

                <span>
                  ₺
                  {
                    productsTotal.toFixed(2)
                  }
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
                  ₺
                  {
                    shippingPrice.toFixed(2)
                  }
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
                  -₺
                  {
                    discount.toFixed(2)
                  }
                </span>

              </div>

              <hr />

              <div className="
              flex
              justify-between
              text-2xl
              font-bold
              ">

                <span>
                  Toplam
                </span>

                <span>
                  ₺
                  {
                    grandTotal.toFixed(2)
                  }
                </span>

              </div>

            </div>

            <button

              disabled={!selectedCard}

                onClick={handlePayment}

              

              className={`
              w-full
              mt-6
              py-3
              rounded-lg
              text-white
              font-semibold

              ${
                selectedCard

                ? "bg-[#23A6F0]"

                : "bg-gray-400"
              }
              `}

            >

              Ödeme Yap

            </button>

          </div>

        </div>

      </div>

    </div>

  );

}