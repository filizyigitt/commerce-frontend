import api from "../../api/axios";

export const setCategories = (

  categories

) => {

  return {

    type:"SET_CATEGORIES",

    payload:categories

  };

};

export const setProductList = (products) => {

  return {

    type:"SET_PRODUCT_LIST",

    payload:products

  };

};


export const setProduct = (product) => {

  return {

    type:"SET_PRODUCT",

    payload:product

  };

};

export const fetchProduct = (id) => {

  return async (dispatch) => {

    try {

      dispatch(

        setFetchState("FETCHING")

      );

      const response = await api.get(

        `/products/${id}`

      );

      dispatch(

        setProduct(

          response.data

        )

      );

      dispatch(

        setFetchState("FETCHED")

      );

    }

    catch(err){

      console.log(err);

      dispatch(

        setFetchState("FAILED")

      );

    }

  };

};

export const setTotal = (total) => {

  return {

    type:"SET_TOTAL",

    payload:total

  };

};

export const setFetchState = (state) => {

  return {

    type:"SET_FETCH_STATE",

    payload:state

  };

};

export const setLimit = (limit) => {

  return {

    type:"SET_LIMIT",

    payload:limit

  };

};

export const setOffset = (offset) => {

  return {

    type:"SET_OFFSET",

    payload:offset

  };

};

export const setFilter = (filter) => {

  return {

    type:"SET_FILTER",

    payload:filter

  };

};
export const fetchCategories = () => {

  return async (dispatch) => {

    try {

      const response = await api.get(

        "/categories"

      );

      console.log(response.data);

      dispatch(

        setCategories(

          response.data

        )

      );

    }
    catch(err){

      console.log(err);

    }

  };

};

export const fetchProducts = (

  page = 0,

  size = 25,

  categoryId = null,

  gender = "",

  sort = ""

) => {

  return async (dispatch) => {

    try {

      dispatch(

        setFetchState("FETCHING")

      );

      let url =
        `/products?page=${page}&size=${size}`;

      if (categoryId) {

        url +=
          `&categoryId=${categoryId}`;

      }

      if (gender) {

        url +=
          `&gender=${gender}`;

      }

      if (sort) {

        url +=
          `&sort=${sort}`;

      }

      console.log(url);

      const response =
        await api.get(url);

      dispatch(

        setProductList(

          response.data.content

        )

      );

      dispatch(

        setTotal(

          response.data.totalElements

        )

      );

      dispatch(

        setFetchState(

          "FETCHED"

        )

      );

    }

    catch (err) {

      console.log(err);

      dispatch(

        setFetchState(

          "FAILED"

        )

      );

    }

  };

};


