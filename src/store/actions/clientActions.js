import api from "../../api/axios";

import { toast }
from "react-toastify";

// ====================
// SET USER
// ====================

export const setUser = (user) => {

  return {

    type:"SET_USER",

    payload:user

  };

};

console.log(
  api.defaults.headers.common
);

// ====================
// SET ROLES
// ====================

export const setRoles = (roles) => {

  return {

    type:"SET_ROLES",

    payload:roles

  };

};

// ====================
// SET THEME
// ====================

export const setTheme = (theme) => {

  return {

    type:"SET_THEME",

    payload:theme

  };

};

// ====================
// SET LANGUAGE
// ====================

export const setLanguage = (language) => {

  return {

    type:"SET_LANGUAGE",

    payload:language

  };

};

// ====================
// FETCH ROLES
// ====================

export const fetchRoles = () => {

  return async (dispatch) => {

    try {

      const response = await api.get(

        "/roles"

      );

      dispatch(

        setRoles(response.data)

      );

    }

    catch(err){

      console.log(err);

    }

  };

};

// ====================
// LOGIN USER
// ====================

export const loginUser = (

  formData,

  rememberMe,

  history

) => {

  return async (dispatch) => {

    try {

      console.log("LOGIN START");

      const response = await api.post(

        "/auth/login",

        formData

      );

      console.log(response.data);

      const user = response.data;

      // SAVE USER REDUX

      dispatch(

        setUser(user)

      );

      // TOKEN

      const token = response.data.token;

      localStorage.setItem(
          "token",
          token
      )

      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      toast.success(

        "Login successful"

      );

      // REDIRECT

      if(history.length > 1){

        history.goBack();

      }

      else{

        history.push("/");

      }

    }

    catch(err){

      console.log(err);

      toast.error(

        err?.response?.data?.message ||

        "Login failed"

      );

    }

  };

};

// ====================
// LOGOUT USER
// ====================

export const logoutUser = () => {

  localStorage.removeItem(

    "token"

  );

  localStorage.removeItem(

    "user"

  );

  return {

    type:"SET_USER",

    payload:{}

  };

};

// ====================
// VERIFY TOKEN
// ====================

/*export const verifyToken = () => {

  return async (dispatch) => {

    const token = localStorage.getItem(

      "token"

    );

    if(!token){

      return;

    }

    try {

      // SET HEADER

      setAuthToken(token);

      // VERIFY REQUEST

      const response = await api.get(

        "/verify"

      );

      console.log(response.data);

      // SAVE USER

      dispatch(

        setUser(response.data)

      );

      // RENEW TOKEN

      localStorage.setItem(

        "token",

        token

      );

      localStorage.setItem(

        "user",

        JSON.stringify(response.data)

      );

      // HEADER RENEW

      setAuthToken(token);

    }

    catch(err){

      console.log(err);

      // INVALID TOKEN

      localStorage.removeItem(

        "token"

      );

      localStorage.removeItem(

        "user"

      );

    

      dispatch(

        setUser({})

      );

    }

  };

};*/