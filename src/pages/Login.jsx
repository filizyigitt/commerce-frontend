import LoginForm
from "../components/auth/LoginForm";

export default function Login(){

  return (

    <section className="
    min-h-screen
    flex
    items-center
    justify-center
    px-4
    py-20
    ">

      <div className="
      w-full
      max-w-md
      ">

        <LoginForm/>

      </div>

    </section>

  );

}