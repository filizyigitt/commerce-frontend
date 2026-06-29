import { Link } from "react-router-dom";

export default function OrderSuccess(){

  return(

    <div className="
    min-h-[70vh]
    flex
    flex-col
    items-center
    justify-center
    text-center
    ">

      <h1 className="
      text-5xl
      font-bold
      text-green-600
      mb-6
      ">

        🎉 Siparişiniz Alındı

      </h1>

      <p className="
      text-xl
      mb-8
      ">

        Siparişiniz başarıyla oluşturuldu.

      </p>

      <Link

        to="/previous-orders"

        className="
        bg-[#23A6F0]
        text-white
        px-8
        py-4
        rounded-lg
        "

      >

        Alışverişe Devam Et

      </Link>

    </div>

  );

}