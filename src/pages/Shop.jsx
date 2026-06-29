import { useState, useEffect } from "react";

import ProductList from "../components/ProductList";

import ShopToolbar from "../components/shop/ShopToolbar";

import Pagination from "../components/shop/Pagination";

import Brands from "../components/shop/Brands";

import CategoryBanner from "../components/shop/CategoryBanner";

import { useParams } from "react-router-dom";

import {

  fetchProducts

} from "../store/actions/productActions";

import {

  useDispatch,

  useSelector

} from "react-redux";

export default function Shop() {

  const dispatch = useDispatch();

  const [view, setView] = useState("grid");

  const [sort, setSort] = useState("");

 const [genderFilter, setGenderFilter] =
  useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const products = useSelector(

    state => state.product.productList

  );

  const total = useSelector(

    state => state.product.total

  );

  const fetchState = useSelector(

    state => state.product.fetchState

  );

  const {

    gender,

    categoryName,

    categoryId

  } = useParams();


  const productsPerPage = 25;

  const backendGender =
  genderFilter ||
  (gender === "kadin" ? "K" :
   gender === "erkek" ? "E" : "");

useEffect(() => {

  dispatch(

    fetchProducts(

      currentPage - 1,
      productsPerPage,
      categoryId,
      backendGender,
      sort
    )
  );

},
 [
  dispatch,
  categoryId,
  backendGender,
  currentPage,
  sort
]);

  // LOADING

  if(

    fetchState === "FETCHING"

  ){

    return (

      <div className="
      h-screen
      flex
      items-center
      justify-center
      ">

        <div className="
        w-16
        h-16
        border-4
        border-[#23A6F0]
        border-t-transparent
        rounded-full
        animate-spin
        " />

      </div>

    );

  }

  return (

    <>

      {/* SHOP HERO */}

      <div className="bg-gray-50 border-b">

        <div className="
        max-w-7xl
        mx-auto
        px-4
        md:px-6
        py-6
        md:py-8
        flex
        flex-col
        md:flex-row
        justify-between
        items-start
        md:items-center
        gap-4
        ">

          <h1 className="
          text-xl
          md:text-2xl
          font-semibold
          text-gray-800
          ">

            Shop

          </h1>

          <div className="
          text-sm
          text-gray-400
          flex
          items-center
          gap-2
          ">

            <span className="
            hover:text-black
            cursor-pointer
            ">

              Home

            </span>

            <span>{">"}</span>

            <span className="text-gray-500">

              Shop

            </span>

          </div>

        </div>

      </div>

      {/* CONTENT */}

      <div className="
      max-w-7xl
      mx-auto
      px-4
      md:px-6
      py-6
      md:py-10
      ">

        {/* TOP CATEGORIES */}

        <CategoryBanner />

        {/* TOOLBAR */}

        <ShopToolbar

          setView={setView}

          setSort={setSort}

          genderFilter={genderFilter}

          setGenderFilter={setGenderFilter}

        />

        {/* PRODUCTS */}

        <ProductList

          products={products}

          showHeader={false}

          view={view}

        />

        {/* PAGINATION */}

        <Pagination 

          totalProducts={total}

          productsPerPage={productsPerPage}

          currentPage={currentPage}

          setCurrentPage={setCurrentPage}

        />

        {/* BRANDS */}

        <Brands />

      </div>

    </>

  );

}