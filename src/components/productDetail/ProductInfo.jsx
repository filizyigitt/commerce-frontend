import {
Heart,
ShoppingCart,
Eye
}
from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, setFavorites } from "../../store/actions/shoppingCartActions";
import {

  addFavorite,

  removeFavorite

} from "../../store/actions/shoppingCartActions";

export default function ProductInfo({
product
}){
const dispatch = useDispatch();
const cart = useSelector(
  state =>
    state.shoppingCart.cart
);
const favorites = useSelector(
  state => 
    state.shoppingCart.favorites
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

  item => item.id === product.id

);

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

return(

<div className="flex-1">

<h1 className="
text-3xl
font-bold 
mb-4
">

{product.name}

</h1>

<div className="
flex
items-center
gap-3
mb-4
">

<span className="
font-semibold
text-yellow-500
">

⭐ {product.rating}

</span>

</div>

<h2 className="
text-3xl
font-bold
">

₺{product.price}

</h2>

<p className="mt-3">

Availability:

<span className="
text-[#23A6F0]
font-semibold
">

{product.stock}

</span>

</p>

<p className="
text-gray-500
mt-6
leading-7
">

{product.description}

</p>

<hr className="my-8"/>

<div className="
flex
gap-3
mb-8
">
    <div className="
  w-8
  h-8
  rounded-full
  bg-[#23A6F0]
  " />

  <div className="
  w-8
  h-8
  rounded-full
  bg-[#23856D]
  " />

  <div className="
  w-8
  h-8
  rounded-full
  bg-[#E77C40]
  " />

  <div className="
  w-8
  h-8
  rounded-full
  bg-[#252B42]
  " />

</div>

<div className="
flex
gap-4
">

<button

onClick={()=>

handleAddToCart()

}
className="
bg-[#23A6F0]
text-white
px-8
py-3
rounded
"
>

Select Options

</button>

<button
onClick={() =>
toggleFavorite(product)
}
className="
border
rounded-full
p-3
hover:bg-gray-100
"
>

<Heart size={18}/>

</button>

<button
  onClick={() => addToCart(product)}
  className="
    border
    rounded-full
    p-3
    hover:bg-gray-100
    "
>
<ShoppingCart/>
</button>

<button>
<Eye/>
</button>

</div>

</div>

);

}