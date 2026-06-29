import { FaV } from "react-icons/fa6";

const initialState = {

  cart:[],
  
  favorites:[],

  payment:{},

  address:[],

  cards:[]

};

export default function shoppingCartReducer(

  state = initialState,

  action

){

  switch(action.type){

    case "SET_CART":

      return {

        ...state,

        cart:action.payload

      };

     case "SET_FAVORITES":

  return {

    ...state,

    favorites:action.payload

  }; 

    case "SET_PAYMENT":

      return {

        ...state,

        payment:action.payload

      };

    case "SET_ADDRESS":

      return {

        ...state,

        address:action.payload

      };

      case "SET_CARDS":

  return {

    ...state,

    cards:action.payload

  };
  case "RESET_CART":

  return {

    ...state,

    cart: []

  };

    default:

      return state;

  }
  

}