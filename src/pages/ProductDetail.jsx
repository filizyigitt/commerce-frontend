import { useEffect } from "react";
import { useParams, Link, useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import ProductGallery from "../components/productDetail/ProductGallery";
import ProductInfo from "../components/productDetail/ProductInfo";
import ProductTabs from "../components/productDetail/ProductTabs";
import RelatedProducts from "../components/productDetail/RelatedProducts";
import Brands from "../components/shop/Brands";

import { fetchProduct } from "../store/actions/productActions";

export default function ProductDetail() {

  const dispatch = useDispatch();
  const history = useHistory();

  const { productId } = useParams();

  const product = useSelector(
    state => state.product.product
  );

  const fetchState = useSelector(
    state => state.product.fetchState
  );

  useEffect(() => {

    dispatch(
      fetchProduct(productId)
    );

  }, [dispatch, productId]);

  if (fetchState === "FETCHING") {

    return (

      <div
        className="
        h-screen
        flex
        items-center
        justify-center
      "
      >

        <div
          className="
          w-16
          h-16
          border-4
          border-[#23A6F0]
          border-t-transparent
          rounded-full
          animate-spin
        "
        />

      </div>

    );

  }

  if (!product?.id) {

    return (

      <div className="max-w-7xl mx-auto px-6 py-20">

        <h1 className="text-3xl font-bold mb-6">
          Product not found
        </h1>

        <Link
          to="/shop"
          className="
          bg-[#23A6F0]
          text-white
          px-6
          py-3
          rounded
          "
        >
          Return Shop
        </Link>

      </div>

    );

  }

  return (

    <section className="bg-[#FAFAFA]">

      <div
        className="
        max-w-7xl
        mx-auto
        px-4
        py-8
      "
      >

        <button
          onClick={() => history.goBack()}
          className="
          mb-6
          text-[#23A6F0]
          font-semibold
          "
        >
          ← Back
        </button>

        <div
          className="
          flex
          gap-3
          text-sm
          text-gray-400
          "
        >

          <Link
            to="/"
            className="
            text-black
            font-semibold
            "
          >
            Home
          </Link>

          <span>{">"}</span>

          <span>Shop</span>

        </div>

      </div>

      <div
        className="
        max-w-7xl
        mx-auto
        px-4
        pb-16
        "
      >

        <div
          className="
          flex
          flex-col
          lg:flex-row
          gap-10
          "
        >

          <ProductGallery
            product={product}
          />

          <ProductInfo
            product={product}
          />

        </div>

      </div>

      <div
        className="
        max-w-7xl
        mx-auto
        px-4
        "
      >

        <ProductTabs
          product={product}
        />

      </div>

      <RelatedProducts />

      <Brands />

    </section>

  );

}