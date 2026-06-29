import ProductList
from "../ProductList";

import {products}
from "../../data/products";

export default function RelatedProducts(){

return(

<ProductList
products={products.slice(0,8)}
showHeader={true}
/>

);

}