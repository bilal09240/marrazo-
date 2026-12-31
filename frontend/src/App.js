import logo from './logo.svg';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Fragment } from 'react/jsx-runtime';
// frontend pages
import Home from './components/home/Home';

//  admin pages..
import Login from './components/admin/Login';
import Dashboard from './components/admin/dashboard/Dashboard';
import Customers from './components/admin/dashboard/Customers';
import Addcustomer from './components/admin/dashboard/Addcustomer';
import Editcustomer from './components/admin/dashboard/Editcustomer';
import Profile from './components/admin/dashboard/Profile';
import Category from './components/admin/dashboard/Category';
import Addcategory from './components/admin/dashboard/Addcategory';
import Editcategory from './components/admin/dashboard/Editcategory';
import Product from './components/admin/dashboard/Product';
import Addproduct from './components/admin/dashboard/Addproducts';
import Editproduct from './components/admin/dashboard/Editproducts';
import Detail from './components/detail/Detail';
import Categorys from './components/category/Categorys';
import Loginn from './components/home/login/Loginn';
import Signup from './components/home/login/Signup';
import Contact from './components/admin/dashboard/Contact';
import Contactus from './components/contactus/Contactus';
import Profileuser from './components/home/Profileuser';
import Changepassword from './components/home/Changepassword';
import Updateprofileuser from './components/home/Updateprofileuser';
import Shopingcart from './components/home/Shopingcart';
import Order from './components/admin/dashboard/Order';
import Checkout from './components/home/Checkout';
import Myorder from './components/home/Myorder';
import ForgotPassword from './components/home/login/Forgotpassword';
import Resetpassword from './components/home/login/Resetpassword';
function App() {
  return (
    <Fragment>
      <BrowserRouter>
        <Routes>
          {/* front routes... */}
          <Route path="/" element={<Home />} />
          <Route path="/kamal/customers" element={<Home />} />
          <Route path="/home/login" element={<Loginn />} />
          <Route path="/profile" element={<Profileuser />} />
          <Route path="/change-password" element={<Changepassword />} />
          <Route path="/user-profile-edit" element={<Updateprofileuser />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route
    path="/reset-password/:token"
    element={<Resetpassword />}
/>




          <Route path="/home/sign-up" element={<Signup />} />
          <Route path="/admin/dashboard/contact-us" element={<Contact />} />
          <Route path="/contact-us" element={<Contactus />} />


          {/* <Route path="/about" element={<About />} /> */}
          {/* Fallback route for unmatched paths */}

          {/* admin routes... */}
          <Route path="/admin" element={<Login />} />
          <Route path="/categorys/:id" element={<Categorys />} />
          <Route path="/search" element={<Categorys />} />
          <Route path="/add-cart" element={<Shopingcart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/my-orders" element={<Myorder />} />




          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/dashboard/customers" element={<Customers />} />

          <Route path="/admin/dashboard/add-customer" element={<Addcustomer />} />
          <Route path="/admin/dashboard/order" element={<Order />} />

          <Route path="/admin/dashboard/edit-customer/:id" element={<Editcustomer />} />
          <Route path="/admin/dashboard/category" element={<Category />} />
          <Route path="/admin/dashboard/add-category" element={<Addcategory />} />
          <Route path="/admin/dashboard/edit-category/:id" element={<Editcategory />} />
          <Route path="/admin/dashboard/product" element={<Product />} />
          <Route path="/admin/dashboard/add-product" element={<Addproduct />} />
          <Route path="/admin/dashboard/edit-product/:id" element={<Editproduct />} />
          <Route path="/admin/dashboard/my-profile" element={<Profile />} />

          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </BrowserRouter>
    </Fragment>
  );
}

export default App;
