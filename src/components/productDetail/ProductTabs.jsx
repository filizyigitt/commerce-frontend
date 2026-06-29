import {useState} from "react";

import Reviews
from "./Reviews";

export default function ProductTabs({
product
}){

const [tab,setTab]=
useState("description");

return(

<div className="mt-20">

<div className="
flex
gap-8
border-b
pb-4
overflow-auto
">

<button
onClick={()=>
setTab("description")
}
>

Description

</button>

<button
onClick={()=>
setTab("info")
}
>

Additional Information

</button>

<button
onClick={()=>
setTab("reviews")
}
>

Reviews

</button>

</div>

<div className="
py-8
text-gray-500
leading-8
">

{tab==="description" &&
product.description}

{tab==="info" &&

<div>

Department:
{product.department}

</div>

}

{tab==="reviews" &&

<Reviews/>

}

</div>

</div>

)

}