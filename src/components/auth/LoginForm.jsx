import { useState } from "react";

import { useForm }
from "react-hook-form";

import {
 Eye,
 EyeOff
}
from "lucide-react";

import {
 useDispatch
}
from "react-redux";

import {
 useHistory
}
from "react-router-dom";

import {
 loginUser
}
from "../../store/actions/clientActions";

export default function LoginForm(){

  const dispatch = useDispatch();

  const history = useHistory();

  const [showPassword,setShowPassword]
  = useState(false);

  const [loading,setLoading]
  = useState(false);

  const {

    register,

    handleSubmit,

    formState:{errors}

  } = useForm();

  const onSubmit = async (data) => {

    console.log("FORM SUBMIT");

    console.log(data);

    setLoading(true);

    await dispatch(

      loginUser(

        {

          email:data.email,

          password:data.password

        },

        data.rememberMe,

        history

      )

    );

    setLoading(false);

  };

  return (

    <form

      onSubmit={handleSubmit(onSubmit)}

      className="
      bg-white
      p-10
      rounded-2xl
      shadow-md
      space-y-6
      "

    >

      <h1 className="
      text-4xl
      font-bold
      text-center
      ">

        Login

      </h1>

      {/* EMAIL */}

      <div>

        <input

          type="email"

          placeholder="Email"

          {...register("email",{

            required:"Email required"

          })}

          className="
          w-full
          border
          p-4
          rounded
          "

        />

        {errors.email && (

          <p className="
          text-red-500
          text-sm
          mt-2
          ">

            {errors.email.message}

          </p>

        )}

      </div>

      {/* PASSWORD */}

      <div className="relative">

        <input

          type={
            showPassword
            ? "text"
            : "password"
          }

          placeholder="Password"

          {...register("password",{

            required:"Password required"

          })}

          className="
          w-full
          border
          p-4
          rounded
          "

        />

        <button

          type="button"

          onClick={() =>

            setShowPassword(

              !showPassword

            )

          }

          className="
          absolute
          right-4
          top-1/2
          -translate-y-1/2
          "

        >

          {showPassword

            ? <EyeOff size={20}/>

            : <Eye size={20}/>

          }

        </button>

      </div>

      {/* REMEMBER */}

      <label className="
      flex
      items-center
      gap-3
      text-sm
      ">

        <input

          type="checkbox"

          {...register("rememberMe")}

        />

        Remember Me

      </label>

      {/* BUTTON */}

      <button

        type="submit"

        disabled={loading}

        className="
        w-full
        bg-[#23A6F0]
        text-white
        py-4
        rounded
        font-semibold
        disabled:opacity-50
        "

      >

        {loading

          ? "Logging In..."

          : "Login"

        }

      </button>

    </form>

  );

}