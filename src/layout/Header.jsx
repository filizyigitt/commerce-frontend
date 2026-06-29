import { useSelector } from "react-redux";
import { useState, useRef, useEffect } from "react";
import {
  ShoppingCart,
  Heart,
  Search,
  User,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter
} from "react-icons/fa";

import { Link } from "react-router-dom";

import { useDispatch } from "react-redux";

import { logoutUser } from "../store/actions/clientActions";

import md5 from "md5";

export default function Header({

  topbarColor = "#252B42",
  topbarHeight = "py-5",

}) {

  const cart = useSelector(

  state =>
  state.shoppingCart.cart

);

const favorites = useSelector(

  state =>
  state.shoppingCart.favorites

);

  const user = useSelector(
    
    state => state.client.user
  );

  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [showCart , setShowCart ] = useState(false);

  const dropdownRef = useRef();

  const dispatch = useDispatch();

  const categories = useSelector(

    state => state.product.categories

  );
    const womenCategories = categories.filter(

  item => item.gender === "k"

);

const menCategories = categories.filter(

  item => item.gender === "e"

);

const topCategories = [

  ...categories

].sort(

  (a,b) =>

  b.rating - a.rating

).slice(0,5);


const cartCount = cart.reduce(
  (total,item) =>
    total + item.quantity,
  0
);

  useEffect(() => {

    function handleClickOutside(e) {

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpen(false);
      }

    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

  }, []);

  return (
    <header className="w-full z-50">

      {/* TOPBAR */}

      <div
        className={`hidden md:block text-white text-xs ${topbarHeight}`}
        style={{ backgroundColor: topbarColor }}
      >

        <div className="max-w-7xl mx-auto flex justify-between px-4 md:px-6 py-2">

          <div className="flex items-center gap-5">

            <Phone size={14} />

            <span>(225) 555-0118</span>

            <div className="flex items-center gap-3">

              <Mail size={14}/>

              <span>
                michelle.rivera@example.com
              </span>

            </div>

          </div>

          <div className="flex gap-4 items-center">

            <span>
              Follow Us :
            </span>

            <FaFacebookF/>

            <FaInstagram/>

            <FaTwitter/>

          </div>

        </div>

      </div>

      {/* NAVBAR */}

      <div className="bg-white">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-6 py-5">

          <h1 className="text-2xl font-bold">
            Bandage
          </h1>

          {/* DESKTOP */}

          <nav className="hidden md:flex gap-8 text-sm font-semibold text-gray-700">

            <Link
              to="/"
              className="hover:text-[#23A6F0]"
            >
              Home
            </Link>

            <div
              ref={dropdownRef}
              className="relative flex items-center gap-1"
            >

              <Link
                to="/shop"
                className="hover:text-[#23A6F0]"
              >
                Shop
              </Link>

              <button
                onClick={() => setOpen(!open)}
              >

                <ChevronDown size={16}/>

              </button>

              {open && (

        <div className="
            absolute
            top-[40px]
            left-0
            bg-white
            shadow-2xl
            px-14
            py-10
            grid
            grid-cols-2
            gap-28
            z-50
            min-w-[520px]
            ">

              {/* WOMEN */}

              <div>

                <h3 className="
                font-bold
                mb-6
                ">

                  Kadın

                </h3>

                <div className="
                flex
                flex-col
                gap-4
                ">

      {womenCategories.map((category)=>(

        <Link

          key={category.id}

          to={`/shop/kadin/${
            category.code.split(":")[1]
          }/${category.id}`}

          className="
          text-gray-500
          hover:text-[#23A6F0]
          transition
          "

        >

          {category.title}

        </Link>

      ))}

    </div>

  </div>

  {/* MEN */}

  <div>

    <h3 className="
    font-bold
    mb-6
    ">

      Erkek

    </h3>

    <div className="
    flex
    flex-col
    gap-4
    ">

      {menCategories.map((category)=>(

        <Link

          key={category.id}

          to={`/shop/erkek/${
            category.code.split(":")[1]
          }/${category.id}`}

          className="
          text-gray-500
          hover:text-[#23A6F0]
          transition
          "

        >

          {category.title}

        </Link>

      ))}

    </div>

  </div>

</div>
        )}

            </div>

            <Link to="/about">About</Link>
            <a>Blog</a>

            <Link to="/contact">
              Contact
            </Link>

            <Link
              to="/team"
              className="hover:text-[#23A6F0]"
            >
              Team
            </Link>

            <Link to="/orders">

              Siparişlerim

            </Link>

          </nav>


          {/* RIGHT ICONS */}

          <div className="
            flex
            items-center
            gap-2
            text-[#23A6F0]
            font-semibold
            ">

              {user?.email ? (

  <div className="
  flex
  items-center
  gap-3
  text-[#23A6F0]
  font-semibold
  ">

    <img

      src={`https://www.gravatar.com/avatar/${md5(

        user.email
        .trim()
        .toLowerCase()

)}`}

      alt="user"

      className="
      w-8
      h-8
      rounded-full
      "

    />

    <div className="
flex
items-center
gap-3
">

  <span>

    {user.name}

  </span>

  <button

    onClick={() =>

      dispatch(

        logoutUser()

      )

    }

    className="
    text-sm
    text-red-500
    "

  >

    Logout

  </button>

</div>

  </div>

) : (

  <div className="
  flex
  items-center
  gap-3
  ">

    <Link to="/login">

      Login

    </Link>

    <Link to="/signup">

      Register

    </Link>

  </div>

)}

            <Search size={18}/>

           <Link
  to="/cart"
  className="relative"
>
  <div
  className="relative"
  onMouseEnter={() => setShowCart(true)}
  onMouseLeave={() => setShowCart(false)}
> 
     <ShoppingCart size={18}/>

     {
  showCart && (

    <div
      className="
      absolute
      top-full
      right-0
      w-[350px]
      bg-white
      shadow-lg
      rounded-lg
      p-4
      z-50
      "
    >

      <p
        className="
        text-[#23A6F0]
        font-semibold
        mb-3
        cursor-pointer
        "
      >

        Sepete Git

      </p>

      {
        cart.map(item => (

          <div
            key={item.product.id}
            className="
            flex
            gap-3
            border-b
            pb-3
            mb-3
            "
          >

            <img
              src={item.product.images?.[0]?.url}
              alt=""
              className="
              w-16
              h-16
              object-cover
              "
            />

            <div>

              <p className="font-semibold">
                {item.product.name}
              </p>

              <p>
                Adet: {item.quantity}
              </p>

              <p>
                ₺{item.product.price}
              </p>

            </div>

          </div>

        ))
      }

    </div>

  )
}
</div>

    <span
      className="
      absolute
      -top-2
      -right-2
      bg-[#23A6F0]
      text-white
      text-xs
      rounded-full
      w-5
      h-5
      flex
      items-center
      justify-center
      "
    >
      {cartCount}
    </span>
 
</Link>

            <Link
              to="/favorites"
              className="relative"
            >

              <Heart size={18}/>

              {favorites.length>0 && (

                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-1 rounded-full">

                  {favorites.length}

                </span>

              )}

            </Link>

          </div>

          {/* MOBILE BUTTON */}

          <button
            className="md:hidden"
            onClick={() =>
              setMobileMenu(!mobileMenu)
            }
          >

            {mobileMenu
              ? <X size={28}/>
              : <Menu size={28}/>
            }

          </button>

        </div>


        {/* MOBILE MENU */}

        {mobileMenu && (

          <div className="md:hidden bg-white border-t">

            <div className="flex flex-col items-center py-10 gap-7 text-[28px] text-gray-500">

              <Link
                to="/"
                onClick={() => setMobileMenu(false)}
              >
                Home
              </Link>

              <Link
                to="/shop"
                onClick={() => setMobileMenu(false)}
              >
                Shop
              </Link>

              <Link to="/about">About</Link>

              <a>Blog</a>

              <Link
                to="/contact"
                onClick={() => setMobileMenu(false)}
              >
                Contact
              </Link>

              <Link
                to="/team"
                onClick={() => setMobileMenu(false)}
              >
                Team
              </Link>

              <Link to="/orders">

                  Siparişlerim

                </Link>

             <div className="flex items-center gap-2 text-[#23A6F0]">

              <User size={20}/>

               <Link
                  to="/login"
                  onClick={() => setMobileMenu(false)}
                >
                  Login
                </Link>

                <span>/</span>

                <Link
                  to="/signup"
                  onClick={() => setMobileMenu(false)}
                >
                  Register
                </Link>

            </div>

              <Search size={24}/>

              <ShoppingCart size={24}/>

              <Heart size={24}/>

            </div>

          </div>

        )}

      </div>

    </header>
  );
}