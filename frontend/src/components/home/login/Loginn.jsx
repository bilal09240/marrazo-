import React from 'react'
import Header from '../../Header'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useState,useEffect } from 'react'
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";




export default function Loginn() {
 const navigate = useNavigate();

    const [first_name, setFirst_name] = useState('')
    const [last_name, setLast_name] = useState('')
    const [email, setEmail] = useState('')
    const [phone_no, setPhone_no] = useState('')
    const [dob, setDob] = useState('')
    const [address, setAddress] = useState('')
    const [password, setPassword] = useState('')
const [confirmPassword, setConfirmPassword] = useState("");    const [status, setStatus] = useState('')
    const [role, setRole] = useState('user')
    const [image, setImage] = useState(null)
    const[searchPassword,setsearchPassword]=useState("")
    const[searchEmail,setsearchEmail]=useState("")

    const handleSubmit=async(e)=>{
       e.preventDefault();
        if (password !== confirmPassword) {
        toast.error("Password and Confirm Password do not match");
        return;
    }
       const formData=new FormData()
       formData.append("first_name",first_name)
       formData.append("last_name", last_name);
            formData.append("email", email);
            formData.append("phone_no", phone_no);
            formData.append("dob", dob);
            formData.append("address", address);
            // formData.append("addres", address);
            formData.append("password", password);
            formData.append("image", image);
            try{
            const response=await axios.post(`${process.env.REACT_APP_API_URL}/user-register`,formData)
            toast.success(response.data.message);
          console.log("rrrrr",response)
          setFirst_name("");
    setLast_name("");
    setEmail("");
    setPhone_no("");
    setDob("");
    setAddress("");
    setPassword("");
     setConfirmPassword("");
    setStatus("");
    setRole("user");
    setImage(null);
         
          } catch (error) {

        console.log(error.response);

    }
    }
    const handleLogin=async(e)=>{
        e.preventDefault();
          // alert("Handle Login Called");

    // console.log("Handle Login Called");
      try {
        const response=await axios.post(`${process.env.REACT_APP_API_URL}/user-login`,  {
        email: searchEmail,
        password: searchPassword
    })
         if(response.data.success){
    toast.success("Login Successful");

    localStorage.setItem("token", response.data.token);

    navigate("/");
}else{
    toast.error(response.data.message);
}
      } catch (error) {
                console.log(error.response);

      }
    }

  return (
    <div>
      <Header></Header>
 <> <ToastContainer position="bottom-right" />
  <div className="breadcrumb">
    <div className="container">
      <div className="breadcrumb-inner">
        <ul className="list-inline list-unstyled">
          <li>
            <a href="home.html">Home</a>
          </li>
          <li className="active">Login</li>
        </ul>
      </div>
      {/* /.breadcrumb-inner */}
    </div>
    {/* /.container */}
  </div>
  {/* /.breadcrumb */}
  <div className="body-content">
    <div className="container">
      <div className="sign-in-page">
        <div className="row">
          {/* Sign-in */}
          <div className="col-md-6 col-sm-6 sign-in">
            <h4 className="">Sign in</h4>
            <p className="">Hello, Welcome to your account.</p>
            <div className="social-sign-in outer-top-xs">
              <a href="#" className="facebook-sign-in">
                <i className="fa fa-facebook" /> Sign In with Facebook
              </a>
              <a href="#" className="twitter-sign-in">
                <i className="fa fa-twitter" /> Sign In with Twitter
              </a>
            </div>
            <form className="register-form outer-top-xs" role="form" onSubmit={handleLogin}>
              <div className="form-group">
                <label className="info-title" htmlFor="exampleInputEmail1">
                  Email Address <span>*</span>
                </label>
                <input
                  type="email"
                  className="form-control unicase-form-control text-input"
                  id="exampleInputEmail1"
                  value={searchEmail}
                  onChange={(e)=>setsearchEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="info-title" htmlFor="exampleInputPassword1">
                  Password <span>*</span>
                </label>
                <input
                  type="password"
                  className="form-control unicase-form-control text-input"
                  id="exampleInputPassword1"
                  value={searchPassword}
                  onChange={(e)=>setsearchPassword(e.target.value)}
                  required
                />
              </div>
              <div className="radio outer-xs">
                <label>
                 
                 
                </label>
                <Link to="/forgot-password" className="forgot-password pull-right">
                  Forgot your Password?
                </Link>
              </div>
              <button
                type="submit"
                className="btn-upper btn btn-primary checkout-page-button"
              >
                Login
              </button>
            </form>
          </div>
          {/* Sign-in */}
          {/* create a new account */}
          <div className="col-md-6 col-sm-6 create-new-account">
            <h4 className="checkout-subtitle">Create a new account</h4>
            <p className="text title-tag-line">Create your new account.</p>
            <form className="register-form outer-top-xs" role="form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="info-title" htmlFor="exampleInputEmail2">
                  Email Address <span>*</span>
                </label>
                <input
                  type="email"
                  
                  className="form-control unicase-form-control text-input"
                  id="exampleInputEmail2"
                  required
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="info-title" htmlFor="exampleInputEmail1">
                  Name <span>*</span>
                </label>
                <input
                  type="text"
                  className="form-control unicase-form-control text-input"
                  id="exampleInputEmail1"
                  required
                  value={first_name}
                  onChange={(e)=>setFirst_name(e.target.value)}
                />
              </div>
               <div className="form-group">
                <label className="info-title" htmlFor="exampleInputEmail1">
               Last Name <span>*</span>
                </label>
                <input
                  type="text"
                  className="form-control unicase-form-control text-input"
                  id="exampleInputEmail1"
                  required
                  value={last_name}
                  onChange={(e)=>setLast_name(e.target.value)}
                />
              </div>
               <div className="form-group">
                <label className="info-title" htmlFor="exampleInputEmail1">
                  Deate Of Birth <span>*</span>
                </label>
                <input
                  type="date"
                  className="form-control unicase-form-control text-input"
                  id="exampleInputEmail1"
                  required
                  value={dob}
                    max={new Date().toISOString().split('T')[0]}
                  onChange={(e)=>setDob(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="info-title" htmlFor="exampleInputEmail1">
                  Phone Number <span>*</span>
                </label>
                <input
                  type="tel"
                  className="form-control unicase-form-control text-input"
                  id="exampleInputEmail1"
                  required
                  maxLength="10" 
                  minLength="10" 
                  value={phone_no}
                  onChange={(e)=>setPhone_no(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="info-title" htmlFor="exampleInputEmail1">
                  Password <span>*</span>
                </label>
                <input
                  type="password"
                  className="form-control unicase-form-control text-input"
                  id="exampleInputEmail1"
                  required
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="info-title" htmlFor="exampleInputEmail1">
                  Confirm Password <span>*</span>
                </label>
                <input
                  type="password"
                  className="form-control unicase-form-control text-input"
                  id="exampleInputEmail1"
                  required
                    value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
               <div className="form-group">
                <label className="info-title" htmlFor="exampleInputEmail1">
                  Profile Image <span>*</span>
                </label>
                <input
                  type="file"
                  className="form-control unicase-form-control text-input"
                  id="exampleInputEmail1"
                  // value={first_name}
                  onChange={(e)=>setImage(e.target.files[0])}
                />
              </div>
               <div className="form-group">
                <label className="info-title" htmlFor="exampleInputEmail1">
                  Address <span>*</span>
                </label>
                <textarea
                  type="text"
                  className="form-control unicase-form-control text-input"
                  id="exampleInputEmail1"
                  required
                  value={address}
                  onChange={(e)=>setAddress(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="btn-upper btn btn-primary checkout-page-button"
              >
                Sign Up
              </button>
            </form>
          </div>
          {/* create a new account */}{" "}
        </div>
        {/* /.row */}
      </div>
      {/* /.sigin-in*/}
      {/* ============================================== BRANDS CAROUSEL ============================================== */}
      <div id="brands-carousel" className="logo-slider wow fadeInUp">
        <div className="logo-slider-inner">
          <div
            id="brand-slider"
            className="owl-carousel brand-slider custom-carousel owl-theme"
          >
            <div className="item m-t-15">
              <a href="#" className="image">
                <img
                  data-echo="assets/images/brands/brand1.png"
                  src="assets/images/blank.gif"
                  alt=""
                />
              </a>
            </div>
            {/*/.item*/}
            <div className="item m-t-10">
              <a href="#" className="image">
                <img
                  data-echo="assets/images/brands/brand2.png"
                  src="assets/images/blank.gif"
                  alt=""
                />
              </a>
            </div>
            {/*/.item*/}
            <div className="item">
              <a href="#" className="image">
                <img
                  data-echo="assets/images/brands/brand3.png"
                  src="assets/images/blank.gif"
                  alt=""
                />
              </a>
            </div>
            {/*/.item*/}
            <div className="item">
              <a href="#" className="image">
                <img
                  data-echo="assets/images/brands/brand4.png"
                  src="assets/images/blank.gif"
                  alt=""
                />
              </a>
            </div>
            {/*/.item*/}
            <div className="item">
              <a href="#" className="image">
                <img
                  data-echo="assets/images/brands/brand5.png"
                  src="assets/images/blank.gif"
                  alt=""
                />
              </a>
            </div>
            {/*/.item*/}
            <div className="item">
              <a href="#" className="image">
                <img
                  data-echo="assets/images/brands/brand6.png"
                  src="assets/images/blank.gif"
                  alt=""
                />
              </a>
            </div>
            {/*/.item*/}
            <div className="item">
              <a href="#" className="image">
                <img
                  data-echo="assets/images/brands/brand2.png"
                  src="assets/images/blank.gif"
                  alt=""
                />
              </a>
            </div>
            {/*/.item*/}
            <div className="item">
              <a href="#" className="image">
                <img
                  data-echo="assets/images/brands/brand4.png"
                  src="assets/images/blank.gif"
                  alt=""
                />
              </a>
            </div>
            {/*/.item*/}
            <div className="item">
              <a href="#" className="image">
                <img
                  data-echo="assets/images/brands/brand1.png"
                  src="assets/images/blank.gif"
                  alt=""
                />
              </a>
            </div>
            {/*/.item*/}
            <div className="item">
              <a href="#" className="image">
                <img
                  data-echo="assets/images/brands/brand5.png"
                  src="assets/images/blank.gif"
                  alt=""
                />
              </a>
            </div>
            {/*/.item*/}
          </div>
          {/* /.owl-carousel #logo-slider */}
        </div>
        {/* /.logo-slider-inner */}
      </div>
      {/* /.logo-slider */}
      {/* ============================================== BRANDS CAROUSEL : END ============================================== */}{" "}
    </div>
    {/* /.container */}
  </div>
  {/* /.body-content */}
  {/* ============================================================= FOOTER ============================================================= */}
  {/* ============================================== INFO BOXES ============================================== */}
  <div className="row our-features-box">
    <div className="container">
      <ul>
        <li>
          <div className="feature-box">
            <div className="icon-truck" />
            <div className="content-blocks">We ship worldwide</div>
          </div>
        </li>
        <li>
          <div className="feature-box">
            <div className="icon-support" />
            <div className="content-blocks">call +1 800 789 0000</div>
          </div>
        </li>
        <li>
          <div className="feature-box">
            <div className="icon-money" />
            <div className="content-blocks">Money Back Guarantee</div>
          </div>
        </li>
        <li>
          <div className="feature-box">
            <div className="icon-return" />
            <div className="content">30 days return</div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</>


    </div>
  )
}
