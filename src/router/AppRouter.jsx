import {
  BrowserRouter,
  Switch,
  Route,
  useLocation,
} from "react-router-dom";

import Home from "../pages/Home";
import Shop from "../pages/Shop";
import ProductDetail from "../pages/ProductDetail";
import Team from "../pages/Team";
import Contact from "../pages/Contact";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import About from "../pages/About";
import Signup from "../pages/Signup";
import Login from "../pages/Login";

import { useEffect } from "react"; 
import { useDispatch } from "react-redux";
import { fetchCategories } from "../store/actions/productActions"; 
//import { verifyToken } from "../store/actions/clientActions";
import Cart from "../pages/Cart";
import CreateOrder from "../pages/CreateOrder"
import Payment from "../pages/Payment";
import OrderSuccess from "../pages/OrderSuccess";
import PreviousOrders from "../pages/PreviousOrders";
import Favorites from "../pages/Favorites";
import Checkout from "../pages/Chechout";


function Layout() {

  const location = useLocation();

  const isShop = location.pathname === "/shop";

  const dispatch = useDispatch();

useEffect(() => {

  dispatch(

    fetchCategories()

  );

  /*dispatch(

    verifyToken()

  );*/

}, []);

  return (
    <>
      {/* HEADER */}
      <Header
        topbarColor={isShop ? "#23856D" : "#252B42"}
        topbarHeight={isShop ? "py-4" : "py-4"}
      />

      {/* PAGES */}
      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/contact" component={Contact} />
        <Route path="/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId"
         component={ProductDetail} />
         <Route path="/shop" component={Shop} />
        <Route path="/team" component={Team}></Route>
        <Route path="/about" component ={About}></Route>
        <Route path="/signup" component={Signup}></Route>
        <Route path="/login" component={Login}></Route>
        <Route
          path="/shop/:gender/:categoryName/:categoryId"
          component={Shop}/>
          <Route path="/cart"> <Cart /></Route>
          <Route path="/create-order" component={CreateOrder}></Route>
          <Route path="/payment" component={Payment}/>
          <Route path="/order-success" component={OrderSuccess}/>
          <Route path="/orders" component={PreviousOrders}></Route>
          <Route path="/favorites" component={Favorites}></Route>
          <Route path="/create-order" component={Checkout}></Route>
       
      </Switch>

      <Footer />
    </>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}