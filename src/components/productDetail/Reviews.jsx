export default function Reviews(){

const comments=[

{
name:"John",
text:"Very nice product"
},

{
name:"Maria",
text:"Quality exceeded expectations"
}

];

return(

<div className="
space-y-6
">

{comments.map(
(item,index)=>(

<div
key={index}
className="
border-b
pb-4
"
>

<h3 className="
font-bold
">

{item.name}

</h3>

<p>

{item.text}

</p>

</div>

)

)}

</div>

)

}