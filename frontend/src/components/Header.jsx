import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom";
export default function Header() {
  const token = localStorage.getItem("token")
  const navigate = useNavigate();
  const logout = () => { localStorage.removeItem("token"); navigate("/"); };
  const [category, setCategory] = useState([])
  // console.log(category);
  const handleCategory = async () => {
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/get`)
      setCategory(response.data.data)
    } catch (error) {
      console.log("error", error)
    }
  }
  useEffect(() => {
    handleCategory()
  }, [])
  return (
    <div>
      <header className="header-style-1">
        {/* ============================================== TOP MENU ============================================== */}
        <div className="top-bar animate-dropdown">
          <div className="container">
            <div className="header-top-inner">
              <div className="cnt-account">
                <ul className="list-unstyled">
                  {/* <li className="myaccount">
              <a href="#">
                <span>My Account</span>
              </a>
            </li> */}
                  {/* <li className="wishlist">
              <a href="#">
                <span>Wishlist</span>
              </a>
            </li> */}
                  {/* <li className="header_cart hidden-xs">
              <a href="#">
                <span>My Cart</span>
              </a>
            </li> */}
                  {/* <li className="check">
              <a href="#">
                <span>Checkout</span>
              </a>
            </li> */}
                  {/* <li className="login">
              <Link to="/home/login">
                <span>Login</span>
              </Link>
            </li> */}

                  {
                    token ? (
                      <li className="dropdown">
                        <button
                          className="btn btn-primary dropdown-toggle"
                          type="button"
                          data-toggle="dropdown"
                        >
                          My Account <span className="caret"></span>
                        </button>

                        <ul
                          className="dropdown-menu"
                          style={{
                            minWidth: "180px",
                            borderRadius: "8px",
                            padding: "8px 0"
                          }}
                        >
                          <li>
                            <Link
                              to="/profile"
                              style={{
                                display: "block",
                                padding: "10px 15px",
                                color: "#0d6efd",
                                fontWeight: "600",
                                textDecoration: "none"
                              }}
                            >
                              👤 Profile
                            </Link>
                          </li>

                          <li>
                            <Link
                              to="/change-password"
                              style={{
                                display: "block",
                                padding: "10px 15px",
                                color: "#0d6efd",
                                fontWeight: "600",
                                textDecoration: "none"
                              }}
                            >
                              🔒 Change Password
                            </Link>
                          </li>
                           <li>
                            <Link
                              to="/my-orders"
                              style={{
                                display: "block",
                                padding: "10px 15px",
                                color: "#0d6efd",
                                fontWeight: "600",
                                textDecoration: "none"
                              }}
                            >
                            🚚 My Orders
                            </Link>
                          </li>

                          <li className="divider"></li>

                          <li>
                            <button
                              onClick={logout}
                              style={{
                                width: "100%",
                                padding: "10px 15px",
                                border: "none",
                                background: "transparent",
                                color: "#dc3545",
                                fontWeight: "600",
                                textAlign: "left",
                                cursor: "pointer"
                              }}
                            >
                              🚪 Logout
                            </button>
                          </li>
                        </ul>
                      </li>
                    ) : (
                     <Link
  to="/home/login"
  style={{
    backgroundColor: "#fff",
    color: "#0d6efd",
    textDecoration: "none",
    padding: "10px 22px",
    borderRadius: "8px",
    fontWeight: "600",
    fontSize: "16px",
    display: "inline-block",
    transition: "0.3s",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
  }}
  onMouseEnter={(e) => {
    e.target.style.backgroundColor = "#f1f1f1";
  }}
  onMouseLeave={(e) => {
    e.target.style.backgroundColor = "#fff";
  }}
>
  Login
</Link>
                    )
                  }
                </ul>
              </div>
              {/* /.cnt-account */}
              <div className="cnt-block">
                <ul className="list-unstyled list-inline">
                  <li className="dropdown dropdown-small">
                    {" "}
                    <a
                      href="#"
                      className="dropdown-toggle"
                      data-hover="dropdown"
                      data-toggle="dropdown"
                    >
                      {/* <span className="value">USD </span> */}
                      {/* <b className="caret" /> */}
                    </a>
                    <ul className="dropdown-menu">
                      <li>
                        <a href="#">USD</a>
                      </li>
                      <li>
                        <a href="#">INR</a>
                      </li>
                      <li>
                        <a href="#">GBP</a>
                      </li>
                    </ul>
                  </li>
                  <li className="dropdown dropdown-small lang">
                    {" "}
                    {/* <a
                href="#"
                className="dropdown-toggle"
                data-hover="dropdown"
                data-toggle="dropdown"
              >
                <span className="value">English </span>
                <b className="caret" />
              </a> */}
                    <ul className="dropdown-menu">
                      <li>
                        <a href="#">English</a>
                      </li>
                      <li>
                        <a href="#">French</a>
                      </li>
                      <li>
                        <a href="#">German</a>
                      </li>
                    </ul>
                  </li>
                </ul>
                {/* /.list-unstyled */}
              </div>
              {/* /.cnt-cart */}
              <div className="clearfix" />
            </div>
            {/* /.header-top-inner */}
          </div>
          {/* /.container */}
        </div>
        {/* /.header-top */}
        {/* ============================================== TOP MENU : END ============================================== */}
        <div className="main-header">
          <div className="container">
            <div className="row">
              <div className="col-xs-12 col-sm-12 col-md-3 logo-holder">
                {/* ============================================================= LOGO ============================================================= */}
                <div className="logo">
                  {" "}
                  <Link to="/">
                    {" "}
                    <img src="/assets/images/logo.png" alt="logo" />{" "}
                  </Link>{" "}
                </div>
                {/* /.logo */}
                {/* ============================================================= LOGO : END ============================================================= */}{" "}
              </div>
              {/* /.logo-holder */}
              <div className="col-lg-7 col-md-6 col-sm-8 col-xs-12 top-search-holder">
                {/* /.contact-row */}
                {/* ============================================================= SEARCH AREA ============================================================= */}
                <div className="search-area">
                  <form>
                    <div className="control-group">
                      <ul className="categories-filter animate-dropdown">
                        <li className="dropdown">
                          {" "}
                          <a
                            className="dropdown-toggle"
                            data-toggle="dropdown"
                            href="category.html"
                          >
                            Categories <b className="caret" />
                          </a>
                          <ul className="dropdown-menu" role="menu">
                            <li className="menu-header">Computer</li>
                            <li role="presentation">
                              <a role="menuitem" tabIndex={-1} href="category.html">
                                - Clothing
                              </a>
                            </li>
                            <li role="presentation">
                              <a role="menuitem" tabIndex={-1} href="category.html">
                                - Electronics
                              </a>
                            </li>
                            <li role="presentation">
                              <a role="menuitem" tabIndex={-1} href="category.html">
                                - Shoes
                              </a>
                            </li>
                            <li role="presentation">
                              <a role="menuitem" tabIndex={-1} href="category.html">
                                - Watches
                              </a>
                            </li>
                          </ul>
                        </li>
                      </ul>
                      <input className="search-field" placeholder="Search here..." />
                      <a className="search-button" href="#" />{" "}
                    </div>
                  </form>
                </div>
                {/* /.search-area */}
                {/* ============================================================= SEARCH AREA : END ============================================================= */}{" "}
              </div>
              {/* /.top-search-holder */}
              {/* <div className="col-lg-2 col-md-3 col-sm-4 col-xs-12 animate-dropdown top-cart-row"> */}
                {/* ============================================================= SHOPPING CART DROPDOWN ============================================================= */}
<div className="col-lg-2 col-md-3 col-sm-4 col-xs-12 animate-dropdown top-cart-row" style={{ display: "flex", justifyContent: "flex-end" }}>

  {token && (
    <div className="dropdown dropdown-cart">
      <Link
        to="/add-cart"
        className="dropdown-toggle lnk-cart"
        data-toggle="dropdown"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          textDecoration: "none",
          color: "#333",
          padding: "8px 16px",
          border: "1px solid #ddd",
          borderRadius: "25px",
          background: "#fff"
        }}
      >
        <span style={{ fontSize: "20px" }}>🛒</span>
        <span style={{ fontWeight: "600", fontSize: "14px" }}>My Cart</span>
      </Link>
    </div>
  )}

</div>
                {/* /.dropdown-cart */}
                {/* ============================================================= SHOPPING CART DROPDOWN : END============================================================= */}{" "}
              {/* </div> */}
              {/* /.top-cart-row */}
            </div>
            {/* /.row */}
          </div>
          {/* /.container */}
        </div>
        {/* /.main-header */}
        {/* ============================================== NAVBAR ============================================== */}
        <div className="header-nav animate-dropdown">
          <div className="container">
            <div className="yamm navbar navbar-default" role="navigation">
              <div className="navbar-header">
                <button
                  data-target="#mc-horizontal-menu-collapse"
                  data-toggle="collapse"
                  className="navbar-toggle collapsed"
                  type="button"
                >
                  <span className="sr-only">Toggle navigation</span>{" "}
                  <span className="icon-bar" /> <span className="icon-bar" />{" "}
                  <span className="icon-bar" />{" "}
                </button>
              </div>
              <div className="nav-bg-class">
                <div
                  className="navbar-collapse collapse"
                  id="mc-horizontal-menu-collapse"
                >
                  <div className="nav-outer">
                    <ul className="nav navbar-nav">
                      {
                        category.map((user, index) => {
                          return (
                            <li className="active dropdown">
                              <Link to={`/categorys/${user._id}`}>{user.name}</Link>
                            </li>
                          );
                        })
                      }
                    </ul>
                    {/* /.navbar-nav */}
                    <div className="clearfix" />
                  </div>
                  {/* /.nav-outer */}
                </div>
                {/* /.navbar-collapse */}
              </div>
              {/* /.nav-bg-class */}
            </div>
            {/* /.navbar-default */}
          </div>
          {/* /.container-class */}
        </div>
        {/* /.header-nav */}
        {/* ============================================== NAVBAR : END ============================================== */}
      </header>





    </div>
  )
}
