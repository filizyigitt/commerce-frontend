import { Redirect,useHistory } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {

  fetchAddress,
  addAddress,
  updateAddress,
  deleteAddress

} from "../store/actions/shoppingCartActions";

export default function CreateOrder() {

  const dispatch = useDispatch();

  const history = useHistory();

  const addressList = useSelector(
    state => state.shoppingCart.address
  );

  const cart = useSelector(
    state => state.shoppingCart.cart
  );

  const user = JSON.parse(

  localStorage.getItem("user")

);

const [showForm,setShowForm] = useState(false);

const [formData,setFormData] = useState({

  title:"",
  name:"",
  surname:"",
  phone:"",
  city:"",
  district:"",
  neighborhood:""

});
  useEffect(() => {

  dispatch(fetchAddress());

}, [dispatch]);

const productsTotal = cart.reduce(

  (total,item) =>

    total +

    Number(item.product?.price || 0) *

    Number(item.quantity || 0),

  0

);
  const [selectedAddress,setSelectedAddress] = useState(null);

  const [editingId,setEditingId] =
useState(null);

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

   
if(!user){

  return <Redirect to="/login" />;

}

const handleContinue = () => {

  if(!selectedAddress){

    alert(
      "Lütfen adres seçiniz"
    );

    return;

  }

  history.push(
    "/payment",
    {
      selectedAddress
    }
  );

};

  return (

    <div className="
    max-w-7xl
    mx-auto
    px-4
    py-10
    ">

      <div className="
      grid
      grid-cols-1
      lg:grid-cols-[1fr_320px]
      gap-8
      ">

        {/* SOL TARAF */}

        <div>

          <h1 className="
          text-3xl
          font-bold
          mb-8
          ">

            Adres Bilgileri

          </h1>

          <div className="
          grid
          md:grid-cols-2
          gap-4
          ">

            {addressList.map(address => (

            <div
              
              key={address.id}
              onClick={() =>
                setSelectedAddress(address)
              }
              className={`
                border
                rounded-lg
                p-4
                cursor-pointer
                transition

                ${
                  selectedAddress?.id === address.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200"
                }
              `}
            >

                <h3 className="
                font-semibold
                text-lg
                mb-2
                ">

                  {address.title}

                </h3>

                <p>

                  {address.name}
                  {" "}
                  {address.surname}

                </p>

                <p>

                  {address.phone}

                </p>

                <p>

                  {address.city}

                </p>

                <p>

                  {address.district}

                </p>

                <p>

                  {address.neighborhood}

                </p>

                <div className="flex gap-2 mt-4">

                 <button

                    onClick={() => {

                      setFormData(address);

                      setEditingId(
                        address.id
                      );

                      setShowForm(true);

                    }}

                    className="
                    px-3
                    py-2
                    bg-yellow-500
                    text-white
                    rounded
                    text-sm
                    "

                  >

                    Düzenle

                  </button>

                  <button
                    onClick={() => {

                      dispatch(

                        deleteAddress(address.id)

                      );

                    }}
                    className="
                    px-3
                    py-2
                    bg-red-500
                    text-white
                    rounded
                    text-sm
                    "
                  >
                    Sil
                  </button>

                </div>

              </div>

              
            ))}

            {/* YENİ ADRES KARTI */}

           <button
            onClick={() =>
                setShowForm(!showForm)
            }
            className="
            border-2
            border-dashed
            border-gray-300
            rounded-xl
            h-[180px]
            flex
            flex-col
            items-center
            justify-center
            hover:border-[#23A6F0]
            hover:text-[#23A6F0]
            transition
            "
            >

            <span className="text-4xl">

                +

            </span>

            <span className="mt-2 font-medium">

                Yeni Adres Ekle

            </span>

            </button>

          </div>

          {
showForm && (

<form

onSubmit={(e)=>{

  e.preventDefault();

if(editingId){

  dispatch(

    updateAddress({

      id: editingId,

      ...formData

    })

  );

}

else{

  dispatch(

    addAddress(formData)

  );

}

dispatch(fetchAddress());

  setEditingId(null);

  setFormData({

    title:"",
    name:"",
    surname:"",
    phone:"",
    city:"",
    district:"",
    neighborhood:""

  });

  setShowForm(false);

}}

className="
mt-8
bg-white
border
rounded-xl
shadow-sm
p-6
space-y-4
"

>

<input 
className="
w-full
border
rounded-md
px-4
py-3
"
placeholder="Adres Başlığı"
value={formData.title}
onChange={(e)=>

setFormData({

...formData,
title:e.target.value

})

}
/>

<input
className="
w-full
border
rounded-md
px-4
py-3
"
placeholder="Ad"
value={formData.name}
onChange={(e)=>

setFormData({

...formData,
name:e.target.value

})

}
/>

<input
className="
w-full
border
rounded-md
px-4
py-3
"
placeholder="Soyad"
value={formData.surname}
onChange={(e)=>

setFormData({

...formData,
surname:e.target.value

})

}
/>

<input
className="
w-full
border
rounded-md
px-4
py-3
"
placeholder="Telefon"
value={formData.phone}
onChange={(e)=>

setFormData({

...formData,
phone:e.target.value

})

}
/>

<input
className="
w-full
border
rounded-md
px-4
py-3
"
placeholder="Şehir"
value={formData.city}
onChange={(e)=>

setFormData({

...formData,
city:e.target.value

})

}
/>

<input
className="
w-full
border
rounded-md
px-4
py-3
"
placeholder="İlçe"
value={formData.district}
onChange={(e)=>

setFormData({

...formData,
district:e.target.value

})

}
/>

<textarea
className="
w-full
border
rounded-md
px-4
py-3
min-h-[120px]
"
placeholder="
Mahalle, Sokak,
Bina No, Daire No
"
value={formData.neighborhood}
onChange={(e)=>

setFormData({

...formData,
neighborhood:e.target.value

})

}
/>

<button
type="submit"
className="
bg-[#23A6F0]
text-white
px-6
py-3
rounded-md
font-semibold
"
>

Adresi Kaydet

</button>

</form>

)

}

     </div>

        {/* SAĞ TARAF */}

        <div>

          <div className="
          border
          rounded-lg
          p-6
          bg-white
          sticky
          top-6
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
            ">

              <div className="
              flex
              justify-between
              ">
                <span>Ürün Toplamı</span>

                <span>
                  ₺{productsTotal.toFixed(2)}
                </span>
              </div>

              <div className="
              flex
              justify-between
              ">
                <span>Kargo</span>

                <span>
                  ₺{shippingPrice.toFixed(2)}
                </span>
              </div>

              <div className="
              flex
              justify-between
              text-green-600
              ">
                <span>İndirim</span>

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

                <span>Toplam</span>

                <span>
                  ₺{grandTotal.toFixed(2)}
                </span>

              </div>

            </div>

            <button

            onClick={handleContinue}

            className="
            w-full
            mt-6
            bg-[#23A6F0]
            text-white
            py-3
            rounded
            "

          >

            Kaydet ve Devam Et

          </button>

          </div>

        </div>

      </div>

      

    </div>

  );

}