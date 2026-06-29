import api from "../../api/axios";

export const setCart = (cart) => {

  return {

    type:"SET_CART",

    payload:cart

  };

};

export const setPayment = (payment) => {

  return {

    type:"SET_PAYMENT",

    payload:payment

  };

};

export const setAddress = (address) => {

  return {

    type:"SET_ADDRESS",

    payload:address

  };

};
export const setFavorites = (

  favorites

) => {

  return {

    type:"SET_FAVORITES",

    payload:favorites

  };

};
export const fetchAddress = () => {

  return async(dispatch) => {

    try{

      const response = await api.get(

        "/user/address"

      );

      dispatch(

        setAddress(

          response.data

        )

      );

    }

    catch(err){

      console.log(err);

    }

  };

};
export const fetchFavorites = () => {

  return async (dispatch) => {

    try {

      const response = await api.get(

        "/user/favorites"

      );

      dispatch(

        setFavorites(

          response.data

        )

      );

    }

    catch (err) {

      console.log(err);

    }

  };

};
export const addFavorite = (productId) => {

  return async (dispatch) => {

    try {

      await api.post(

        `/user/favorites/${productId}`

      );

      dispatch(

        fetchFavorites()

      );

    }

    catch(err){

      console.log(err);

    }

  };

};

export const removeFavorite = (productId) => {

  return async (dispatch) => {

    try {

      await api.delete(

        `/user/favorites/${productId}`

      );

      dispatch(

        fetchFavorites()

      );

    }

    catch(err){

      console.log(err);

    }

  };

};

export const addAddress = (

  addressData

) => {

  return async(dispatch) => {

    try{

      await api.post(

        "/user/address",

        addressData

      );

      dispatch(

        fetchAddress()

      );

    }

    catch(err){

      console.log(err);

    }

  }


}
export const updateAddress = (

  addressData

) => {

  return async(dispatch) => {

    try{

      await api.put(

        "/user/address",

        addressData

      );

      dispatch(

        fetchAddress()

      );

    }

    catch(err){

      console.log(err);

    }

  };

};
export const deleteAddress = (

  addressId

) => {

  return async(dispatch) => {

    try{

      await api.delete(

        `/user/address/${addressId}`

      );

      dispatch(

        fetchAddress()

      );

    }

    catch(err){

      console.log(err);

    }

  };

};
export const setCards = (

  cards

) => {

  return {

    type:"SET_CARDS",

    payload:cards

  };

};export const fetchCards = () => {

  return async(dispatch) => {

    try{

      const response = await api.get(

        "/user/card"

      );

      dispatch(

        setCards(

          response.data

        )

      );

    }

    catch(err){

      console.log(err);

    }

  };

};
export const addCard = (

  cardData

) => {

  return async(dispatch) => {

    try{

      await api.post(

        "/user/card",

        cardData

      );

      dispatch(

        fetchCards()

      );

    }

    catch(err){

      console.log(err);

    }

  };

};
export const updateCard = (

  cardData

) => {

  return async(dispatch) => {

    try{

      await api.put(

        "/user/card",

        cardData

      );

      dispatch(

        fetchCards()

      );

    }

    catch(err){

      console.log(err);

    }

  };

};
export const deleteCard = (

  cardId

) => {

  return async(dispatch) => {

    try{

      await api.delete(

        `/user/card/${cardId}`

      );

      dispatch(

        fetchCards()

      );

    }

    catch(err){

      console.log(err);

    }

  };

};
export const resetCart = () => {

  return {

    type:"RESET_CART"

  };

};
export const fetchCart = () => {

  return async (dispatch) => {

    try {

      const response = await api.get(
        "/cart"
      );

      console.log(
        "CART RESPONSE:",
        response.data
      );

      dispatch(
        setCart(
          response.data.cartItems || []
        )
      );

    }

    catch(err){

      console.log(err);

    }

  };

};

export const addToCart = (

  productId,

  count = 1

) => {

  return async (dispatch) => {

    try {

      console.log(
        "TOKEN:",
        localStorage.getItem("token")
      );

      console.log(
        "PRODUCT ID:",
        productId
      );

      await api.post(

        "/cart/items",

        {
          productId,
          quantity: count
        }

      );

      dispatch(fetchCart());

    }

    catch(err){

      console.log(
        err.response
      );

    }

  };

};

export const removeCartItem = (

  cartItemId

) => {

  return async (dispatch) => {

    try {

      await api.delete(

        `/cart/items/${cartItemId}`

      );

      dispatch(

        fetchCart()

      );

    }

    catch(err){

      console.log(err);

    }

  };

};

export const clearCart = () => {

  return async (dispatch) => {

    try {

      await api.delete(

        "/cart"

      );

      dispatch(

        setCart([])

      );

    }

    catch(err){

      console.log(err);

    }

  };

};

export const updateCartItem = (

  cartItemId,

  quantity

) => {

  return async (dispatch) => {

    try {

      await api.put(

        `/cart/items/${cartItemId}?quantity=${quantity}`

      );

      dispatch(

        fetchCart()

      );

    }

    catch(err){

      console.log(err);

    }

  };

};