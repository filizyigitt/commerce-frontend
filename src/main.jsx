import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import AppRouter from "./router/AppRouter";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Provider } from "react-redux";
import store from "./store/store";


ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}> 
    <AppRouter  />
    <ToastContainer />
  </Provider>
  
);