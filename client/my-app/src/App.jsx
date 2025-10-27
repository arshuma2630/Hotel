import Navbar from "./components/Navbar";
import {Routes, Route} from "react-router-dom";
import Login from "./page/Login";
import Register from "./page/Register";
import HomePage from "./page/HomePage";
import UserRoutes from "./components/routes/Private";
import AdminRoutes from "./components/routes/Admin";
import UserDashboard from "./page/user/UserDashboard";
import YourOrder from "./page/user/YourOrder";
import Dashboard from "./page/admin/Dashboard";
import CreatePost from "./page/admin/CreatePost";
import CreateCategory from "./page/admin/CreateCategory";
import Advertisement from "./components/Advertisement";
import Details from "./page/admin/Details";
import AllPost from "./page/admin/AllPost";
import ProductDetails from "./page/ProductDetails";
import CartPage from "./page/CartPage";
import SearchPage from "./page/SearchPage";
import ThankYou from "./components/ThankYou";
import SelectedCategory from "./pages/SelectedCategory";

function App() {
 
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/product/:slug" element={<ProductDetails/>}/>
      <Route path="/cart" element={<CartPage/>}/>
      <Route path="/search" element={<SearchPage/>}/>
      <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/category/:slug" element={<SelectedCategory />} />

      
      <Route path="/user" element={<UserRoutes/>}>
      <Route path="" element={<UserDashboard/>}/>
      <Route path="your-order" element={<YourOrder/>}/>
      </Route>
       <Route path="/admin" element={<AdminRoutes/>}>
       <Route path="/admin/details" element={<Details/>}/>
       <Route path="" element={<Dashboard/>}/>
       <Route path="/admin/create-post" element={<CreatePost/>}/>
       <Route path="/admin/create-category" element={<CreateCategory/>}/>
       <Route path="/admin/all-post" element={<AllPost/>}/>
      
       </Route>
       </Routes>
       <Advertisement/>
       <Footer/>
    </>
  );
}

export default App;
