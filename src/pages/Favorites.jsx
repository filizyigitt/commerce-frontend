import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import ProductList from "../components/ProductList";

import {
  fetchFavorites
} from "../store/actions/shoppingCartActions";

export default function Favorites() {

  const dispatch = useDispatch();

  const favorites = useSelector(
    state => state.shoppingCart.favorites
  );

  useEffect(() => {

    dispatch(fetchFavorites());

  }, [dispatch]);

  const favoriteProducts = favorites.map(

    favorite => favorite.product

  );

  return (

    <div className="max-w-7xl mx-auto px-4 py-10">

      <h1 className="text-3xl font-bold mb-8">

        Favorilerim

      </h1>

      <ProductList

        products={favoriteProducts}

        showHeader={false}

      />

    </div>

  );

}