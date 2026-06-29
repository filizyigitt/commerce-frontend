import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import api from "../../api/axios";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import { useHistory } from "react-router-dom";
import { useDispatch,  useSelector } from "react-redux";
import {fetchRoles} from "../../store/actions/clientActions"


export default function SignupForm(){

  const { register,handleSubmit,watch,
    formState:{errors}} = useForm({
    defaultValues:{
      role_id:3
    }

  });
  const password =watch("password");
  const [showPassword,setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const selectedRole = watch("role_id");

  const history = useHistory();

  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const roles = useSelector(

    state => state.client.roles

  );

  const isStore = roles.find(

    role =>

    String(role.id) === String(selectedRole)

  )?.name === "STORE";
      

useEffect(() => {

  if(roles.length === 0){

    dispatch(fetchRoles());

  }

},[dispatch, roles.length]);

  // SUBMIT

  const onSubmit = async (data) => {

    data.role_id = Number(data.role_id);
    delete data.confirmPassword;


    if(!isStore){

      delete data.store;

    }

  try {

    setLoading(true);

    // API REQUEST

    await api.post(

        "/auth/register",


      data

    );

    // SUCCESS

    toast.success(

      "You need to click link in email to activate your account!"

    );

    history.goBack();

  }

  catch(err){

    console.log(err);

    toast.error(

      err?.response?.data?.message ||

      "Signup failed"

    );

  }

  finally{

    setLoading(false);

  }

};

  return (

    <form
      onSubmit={handleSubmit(onSubmit)}
      className="
      space-y-6
      bg-white
      p-10
      rounded-xl
      shadow-md
      "
    >

      <h1 className="
      text-4xl
      font-bold
      text-center
      mb-10
      ">

        Sign Up

      </h1>

      {/* NAME */}

      <div>

        <input

          type="text"

          placeholder="Name"

          {...register("name",{

            required:"Name required",

            minLength:{
              value:3,
              message:"Min 3 chars"
            }

          })}

          className="
          w-full
          border
          p-4
          rounded
          "
        />

        {errors.name && (

          <p className="
          text-red-500
          text-sm
          mt-2
          ">

            {errors.name.message}

          </p>

        )}

            </div>
            <div>

        <input

          type="text"

          placeholder="Surname"

          {...register("surname",{

            required:"Surname required",

            minLength:{
              value:2,
              message:"Min 2 chars"
            }

          })}

          className="
          w-full
          border
          p-4
          rounded
          "

        />

        {errors.surname && (

          <p className="
          text-red-500
          text-sm
          mt-2
          ">

            {errors.surname.message}

          </p>

        )}

      </div>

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

      </div>

      {/* PASSWORD */}

      <div className="relative">

        <input

          type={showPassword 
            ?"text"
            :"password"
          }

          placeholder="Password"

          {...register("password",{
            required:"Password required",

            pattern:{
               value:
             /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,

            message:
            "Minimum 8 karakter , küçük harf , büyük harf, sayı ve özel karakter giriniz!"
            }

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
        onClick={()=> setShowPassword(!showPassword)}
        className="
        absolute 
        right-4 
        top-1/2"
        >
        {showPassword
         ? <EyeOff size={20}/>
         : <Eye size={20}/>
    }

        </button>

        {errors.password && (
          <p className="text-red-500 text-sm mt-2">
            {errors.password.message}
          </p>
        )}

      </div>

      <div className="relative">

        <input

          type={showConfirmPassword
            ? "text"
            :"password"
          }

          placeholder="Confirm Password"

          {...register("confirmPassword",{

            required:"Confirm password",

            validate:(value)=>

              value === password ||

              "Şİfreler Eşleşmiyor"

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
        onClick={()=> setShowConfirmPassword(!showConfirmPassword)}
        className="
        absolute 
        right-4 
        top-1/2"
        >
        {showConfirmPassword
         ? <EyeOff size={20}/>
         : <Eye size={20}/>
    }

        </button>
        

        {errors.confirmPassword && (

          <p className="
          text-red-500
          text-sm
          mt-2
          ">

            {errors.confirmPassword.message}

          </p>

        )}

      </div>

      {/* ROLE */}

      <div>

        <select

          {...register("role_id")}

          className="
          w-full
          border
          p-4
          rounded
          "
        >

          {roles.map(role=>(

            <option
               key={`${role.id}-${role.code}`}
              value={role.id}
            >

              {role.name}

            </option>

          ))}

        </select>

      </div>
      {/* STORE FIELDS */}

{isStore && (

  <div className="
  space-y-6
  border-t
  pt-8
  ">

    {/* STORE NAME */}

    <div>

      <input

        type="text"

        placeholder="Store Name"

        {...register("store.name",{

          required:"Store name required",

          minLength:{
            value:3,
            message:"Min 3 chars"
          }

        })}

        className="
        w-full
        border
        p-4
        rounded
        "
      />

      {errors.store?.name && (

        <p className="
        text-red-500
        text-sm
        mt-2
        ">

          {errors.store.name.message}

        </p>

      )}

    </div>

    {/* PHONE */}

    <div>

      <input

        type="text"

        placeholder="Store Phone"

        {...register("store.phone",{

          required:"Phone required",

          pattern:{

            value:
            /^(\+90|0)?5\d{9}$/,

            message:
            "Invalid Türkiye phone number"

          }

        })}

        className="
        w-full
        border
        p-4
        rounded
        "
      />

      {errors.store?.phone && (

        <p className="
        text-red-500
        text-sm
        mt-2
        ">

          {errors.store.phone.message}

        </p>

      )}

    </div>

    {/* TAX */}

    <div>

      <input

        type="text"

        placeholder="Tax Number"

        {...register("store.tax_no",{

          required:"Tax number required",

          pattern:{

            value:
            /^T\d{4}V\d{6}$/,

            message:
            "Format: TXXXXVXXXXXX"

          }

        })}

        className="
        w-full
        border
        p-4
        rounded
        "
      />

      {errors.store?.tax_no && (

        <p className="
        text-red-500
        text-sm
        mt-2
        ">

          {errors.store.tax_no.message}

        </p>

      )}

    </div>

    {/* IBAN */}

    <div>

      <input

        type="text"

        placeholder="IBAN"

        {...register("store.bank_account",{

          required:"IBAN required",

          pattern:{

            value:
            /^TR\d{24}$/,

            message:
            "Invalid TR IBAN"

          }

        })}

        className="
        w-full
        border
        p-4
        rounded
        "
      />

      {errors.store?.bank_account && (

        <p className="
        text-red-500
        text-sm
        mt-2
        ">

          {errors.store.bank_account.message}

        </p>

      )}

    </div>

  </div>

)}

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
  disabled:cursor-not-allowed
  "

>

  {loading

    ? "Creating Account..."

    : "Create Account"

  }

</button>

    </form>

  );

}