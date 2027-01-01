import React from 'react'
import Header from '../Header'
import Footer from '../Footer'
import { Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react';
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";



export default function Categorys() {
      const navigate = useNavigate();

  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || "";
  const searchCategory = searchParams.get("category") || "";
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

  useEffect(() => {
    getProducts();
  }, [id, searchQuery, searchCategory]);

  const getProducts = async () => {
    setLoading(true);
    try {
      if (id) {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/products/category/${id}`
        );
        setProducts(Array.isArray(response.data?.data) ? response.data.data : []);
      } else {
        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/search-product`,
          {
            name: searchQuery,
            category: searchCategory,
            status: "true"
          }
        );
        setProducts(Array.isArray(response.data?.data) ? response.data.data : []);
      }
    } catch (error) {
      console.log(error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };
  const handleAddCart = async (product_id) => {
    const token = localStorage.getItem("token");

    if (!token) {
        Swal.fire({
            icon: "warning",
            title: "Login Required",
            text: "Please login first."
        });
        return;
    }

    try {
        const response = await axios.post(
            `${process.env.REACT_APP_API_URL}/add-cart`,
            {
                product_id: product_id
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        Swal.fire({
            icon: "success",
            title: "Added!",
            text: response.data.message || "Product added to cart successfully.",
            timer: 1500,
            showConfirmButton: false
        });

    } catch (error) {
        console.log(error);

        Swal.fire({
            icon: "error",
            title: "Error",
            text: error.response?.data?.message || "Something went wrong."
        });
    }
};

  return (
    <div>
        <Header></Header>
        
  <div className="breadcrumb">
    <div className="container">
      <div className="breadcrumb-inner">
        <ul className="list-inline list-unstyled">
          <li>
            <a href="#">Home</a>
          </li>
          <li className="active">Handbags</li>
        </ul>
      </div>
      {/* /.breadcrumb-inner */}
    </div>
    {/* /.container */}
  </div>
  {/* /.breadcrumb */}
  <div className="body-content outer-top-xs">
    <div className="container">
      <div className="row">
        <div className="col-xs-12 col-sm-12 col-md-12 rht-col">
          {/* ========================================== SECTION – HERO ========================================= */}
          {/* <div id="category" className="category-carousel hidden-xs">
            <div className="item">
              <div className="image">
                {" "}
                <img
                  src="assets/images/banners/cat-banner-1.jpg"
                  alt=""
                  className="img-responsive"
                />{" "}
              </div>
              <div className="container-fluid">
                <div className="caption vertical-top text-left">
                  <div className="big-text"> Big Sale </div>
                  <div className="excerpt hidden-sm hidden-md">
                    {" "}
                    Save up to 49% off{" "}
                  </div>
                  <div className="excerpt-normal hidden-sm hidden-md">
                    {" "}
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit{" "}
                  </div>
                  <div className="buy-btn">
                    <a href="#" className="lnk btn btn-primary">
                      Show Now
                    </a>
                  </div>
                </div>
               
              </div>
            </div>
          </div> */}
          <div className="clearfix filters-container m-t-10">
            <div className="row">
              <div className="col col-sm-6 col-md-3 col-lg-3 col-xs-6">
                <div className="filter-tabs">
                  <ul
                    id="filter-tabs"
                    className="nav nav-tabs nav-tab-box nav-tab-fa-icon"
                  >
                    <li className="active">
                      {" "}
                      <a data-toggle="tab" href="#grid-container">
                        <i className="icon fa fa-th-large" />
                        Grid
                      </a>{" "}
                    </li>
                    <li>
                      <a data-toggle="tab" href="#list-container">
                        <i className="icon fa fa-bars" />
                        List
                      </a>
                    </li>
                  </ul>
                </div>
                {/* /.filter-tabs */}
              </div>
              {/* /.col */}
              <div className="col col-sm-12 col-md-5 col-lg-5 hidden-sm">
                <div className="col col-sm-6 col-md-6 no-padding">
                  <div className="lbl-cnt">
                    {" "}
                    <span className="lbl">Sort by</span>
                    <div className="fld inline">
                      <div className="dropdown dropdown-small dropdown-med dropdown-white inline">
                        <button
                          data-toggle="dropdown"
                          type="button"
                          className="btn dropdown-toggle"
                        >
                          {" "}
                          Position <span className="caret" />{" "}
                        </button>
                        <ul role="menu" className="dropdown-menu">
                          <li role="presentation">
                            <a href="#">position</a>
                          </li>
                          <li role="presentation">
                            <a href="#">Price:Lowest first</a>
                          </li>
                          <li role="presentation">
                            <a href="#">Price:HIghest first</a>
                          </li>
                          <li role="presentation">
                            <a href="#">Product Name:A to Z</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /.fld */}
                  </div>
                  {/* /.lbl-cnt */}
                </div>
                {/* /.col */}
                <div className="col col-sm-6 col-md-6 no-padding hidden-sm hidden-md">
                  <div className="lbl-cnt">
                    {" "}
                    <span className="lbl">Show</span>
                    <div className="fld inline">
                      <div className="dropdown dropdown-small dropdown-med dropdown-white inline">
                        <button
                          data-toggle="dropdown"
                          type="button"
                          className="btn dropdown-toggle"
                        >
                          {" "}
                          1 <span className="caret" />{" "}
                        </button>
                        {/* <ul role="menu" className="dropdown-menu">
                          <li role="presentation">
                            <a href="#">1</a>
                          </li>
                          <li role="presentation">
                            <a href="#">2</a>
                          </li>
                          <li role="presentation">
                            <a href="#">3</a>
                          </li>
                          <li role="presentation">
                            <a href="#">4</a>
                          </li>
                          <li role="presentation">
                            <a href="#">5</a>
                          </li>
                          <li role="presentation">
                            <a href="#">6</a>
                          </li>
                          <li role="presentation">
                            <a href="#">7</a>
                          </li>
                          <li role="presentation">
                            <a href="#">8</a>
                          </li>
                          <li role="presentation">
                            <a href="#">9</a>
                          </li>
                          <li role="presentation">
                            <a href="#">10</a>
                          </li>
                        </ul> */}
                      </div>
                    </div>
                    {/* /.fld */}
                  </div>
                  {/* /.lbl-cnt */}
                </div>
                {/* /.col */}
              </div>
              {/* /.col */}
              <div className="col col-sm-6 col-md-4 col-xs-6 col-lg-4 text-right">
                <div className="pagination-container">
                  {/* <ul className="list-inline list-unstyled">
                    <li className="prev">
                      <a href="#">
                        <i className="fa fa-angle-left" />
                      </a>
                    </li>
                    <li>
                      <a href="#">1</a>
                    </li>
                    <li className="active">
                      <a href="#">2</a>
                    </li>
                    <li>
                      <a href="#">3</a>
                    </li>
                    <li>
                      <a href="#">4</a>
                    </li>
                    <li className="next">
                      <a href="#">
                        <i className="fa fa-angle-right" />
                      </a>
                    </li>
                  </ul> */}
                  {/* /.list-inline */}
                </div>
                {/* /.pagination-container */}{" "}
              </div>
              {/* /.col */}
            </div>
            {/* /.row */}
          </div>
          <div className="search-result-container ">
            <div id="myTabContent" className="tab-content category-list">
              <div className="tab-pane active " id="grid-container">
                <div className="category-product">
                  <div className="row">
                       {/* {products.map((item) => (
          <div className="col-md-3 mb-4" key={item._id}>
            <div className="card">

              <img
                src={`${process.env.REACT_APP_API_URL}/uploads/${item.image}`}
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
                alt={item.name}
              />

              <div className="card-body">

                <h5>{item.name}</h5>

                <p>₹ {item.discount_amount}</p>
                 <p>₹ {item.price}</p>

              </div>

            </div>

          </div>
        ))} */}
{/* {products.map((item) => (
  <div className="col-md-3 mb-4" key={item._id}>
    <div className="card" onClick={() => navigate(`/detail/${item._id}`)}>

      <img
        src={`${process.env.REACT_APP_API_URL}/uploads/${item.image}`}
        className="card-img-top"
        style={{ height: "220px", objectFit: "cover" }}
        alt={item.name}
      />

      <div className="card-body">

        <h5>{item.name}</h5>

        <div style={{ marginBottom: "15px" }}>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#222",
              marginRight: "8px",
            }}
          >
            ₹{item.discount_amount}
          </span>

          <span
            style={{
              color: "#999",
              textDecoration: "line-through",
              fontSize: "14px",
            }}
          >
            ₹{item.price}
          </span>
        </div>

      </div>
    

    </div>
      <button  onClick={() => navigate("/add-cart")}
          style={{
            width: "100%",
            height: "42px",
            border: "none",
            background: "#2196f3",
            color: "#fff",
            fontWeight: 700,
            fontSize: "13px",
            borderRadius: "3px",
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            overflow: "hidden",
          }}
        >
          <span
            style={{
              width: "42px",
              height: "42px",
              background: "#f5c518",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <i className="fa fa-shopping-cart" />
          </span>

          <span
            style={{
              flex: 1,
              textAlign: "center",
            }}
          >
            ADD TO CART
          </span>
        </button>
  </div>
))} */}
{loading ? (
  <div className="col-md-12 text-center" style={{ padding: "40px 0" }}>
    <h4>Loading products...</h4>
  </div>
) : products.length === 0 ? (
  <div className="col-md-12 text-center" style={{ padding: "40px 0" }}>
    <h4>No products found{searchQuery ? ` for "${searchQuery}"` : ""}.</h4>
  </div>
) : null}
{!loading && products.map((item) => (
  <div className="col-md-3 mb-4" key={item._id}>
    <div className="card" onClick={() => navigate(`/detail/${item._id}`)}>

      <img
        src={
          item.image
            ? `${process.env.REACT_APP_API_URL}/uploads/${item.image}`
            : `${process.env.REACT_APP_API_URL}/uploads/no-img.jpg`
        }
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = `${process.env.REACT_APP_API_URL}/uploads/no-img.jpg`;
        }}
        className="card-img-top"
        style={{ height: "220px", objectFit: "cover" }}
        alt={item.name}
      />

      <div className="card-body">

        <h5>{item.name}</h5>

        <div style={{ marginBottom: "15px" }}>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#222",
              marginRight: "8px",
            }}
          >
            ₹{item.discount_amount.toLocaleString("en-IN")}
          </span>

          <span
            style={{
              color: "#999",
              textDecoration: "line-through",
              fontSize: "14px",
            }}
          >
            ₹{item.price.toLocaleString("en-IN")}
          </span>
        </div>

      </div>
    

    </div>
      <button  onClick={(e) => { e.stopPropagation(); handleAddCart(item._id); }}
          style={{
    width: "100%",
    height: "42px",
    border: "1px solid #2196f3",
    background: "#fff",
    color: "#000",
    fontWeight: "700",
    fontSize: "13px",
    borderRadius: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.target.style.background = "#2196f3";
    e.target.style.color = "#fff";
  }}
  onMouseLeave={(e) => {
    e.target.style.background = "#fff";
    e.target.style.color = "#000";
  }}
        >
        

          <span
            style={{
              flex: 1,
              textAlign: "center",
            }}
          >
            ADD TO CART
          </span>
        </button>
  </div>
))}
                  </div>
                  {/* /.row */}
                </div>
                {/* /.category-product */}
              </div>
              {/* /.tab-pane */}
              <div className="tab-pane " id="list-container">
                <div className="category-product">
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p3.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag new">
                          <span>new</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p4.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag sale">
                          <span>sale</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p5.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag hot">
                          <span>hot</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p6.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag hot">
                          <span>hot</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p7.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag sale">
                          <span>sale</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p8.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag new">
                          <span>new</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p9.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag new">
                          <span>new</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p10.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag sale">
                          <span>sale</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p11.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag hot">
                          <span>hot</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p12.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag new">
                          <span>new</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p13.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag sale">
                          <span>sale</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                  <div className="category-product-inner">
                    <div className="products">
                      <div className="product-list product">
                        <div className="row product-list-row">
                          <div className="col col-sm-3 col-lg-3">
                            <div className="product-image">
                              <div className="image">
                                {" "}
                                <img
                                  src="assets/images/products/p14.jpg"
                                  alt=""
                                />{" "}
                              </div>
                            </div>
                            {/* /.product-image */}
                          </div>
                          {/* /.col */}
                          <div className="col col-sm-9 col-lg-9">
                            <div className="product-info">
                              <h3 className="name">
                                <a href="detail.html">Floral Print Buttoned</a>
                              </h3>
                              <div className="rating rateit-small" />
                              <div className="product-price">
                                {" "}
                                <span className="price"> $450.99 </span>{" "}
                                <span className="price-before-discount">
                                  $ 800
                                </span>{" "}
                              </div>
                              {/* /.product-price */}
                              <div className="description m-t-10">
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget, lacinia id purus.
                                Suspendisse posuere arcu diam, id accumsan eros
                                pharetra ac. Nulla enim risus, facilisis
                                bibendum gravida eget. Suspendisse posuere arcu
                                diam, id accumsan eros pharetra ac. Nulla enim
                                risus, facilisis bibendum gravida eget, lacinia
                                id purus. Suspendisse posuere arcu diam, id
                                accumsan eros pharetra.
                              </div>
                              <div className="cart clearfix animate-effect">
                                <div className="action">
                                  <ul className="list-unstyled">
                                    <li className="add-cart-button btn-group">
                                      <button
                                        className="btn btn-primary icon"
                                        data-toggle="dropdown"
                                        type="button"
                                      >
                                        {" "}
                                        <i className="fa fa-shopping-cart" />{" "}
                                      </button>
                                      <button
                                        className="btn btn-primary cart-btn"
                                        type="button"
                                      >
                                        Add to cart
                                      </button>
                                    </li>
                                    <li className="lnk wishlist">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Wishlist"
                                      >
                                        {" "}
                                        <i className="icon fa fa-heart" />{" "}
                                      </a>{" "}
                                    </li>
                                    <li className="lnk">
                                      {" "}
                                      <a
                                        className="add-to-cart"
                                        href="detail.html"
                                        title="Compare"
                                      >
                                        {" "}
                                        <i className="fa fa-signal" />{" "}
                                      </a>{" "}
                                    </li>
                                  </ul>
                                </div>
                                {/* /.action */}
                              </div>
                              {/* /.cart */}
                            </div>
                            {/* /.product-info */}
                          </div>
                          {/* /.col */}
                        </div>
                        {/* /.product-list-row */}
                        <div className="tag hot">
                          <span>hot</span>
                        </div>
                      </div>
                      {/* /.product-list */}
                    </div>
                    {/* /.products */}
                  </div>
                  {/* /.category-product-inner */}
                </div>
                {/* /.category-product */}
              </div>
              {/* /.tab-pane #list-container */}
            </div>
            {/* /.tab-content */}
            <div className="clearfix filters-container bottom-row">
              <div className="text-right">
                <div className="pagination-container">
                  {/* <ul className="list-inline list-unstyled">
                    <li className="prev">
                      <a href="#">
                        <i className="fa fa-angle-left" />
                      </a>
                    </li>
                    <li>
                      <a href="#">1</a>
                    </li>
                    <li className="active">
                      <a href="#">2</a>
                    </li>
                    <li>
                      <a href="#">3</a>
                    </li>
                    <li>
                      <a href="#">4</a>
                    </li>
                    <li className="next">
                      <a href="#">
                        <i className="fa fa-angle-right" />
                      </a>
                    </li>
                  </ul> */}
                  {/* /.list-inline */}
                </div>
                {/* /.pagination-container */}{" "}
              </div>
              {/* /.text-right */}
            </div>
            {/* /.filters-container */}
          </div>
          {/* /.search-result-container */}
        </div>
        {/* /.col */}
      </div>
      {/* /.row */}
      {/* ============================================== BRANDS CAROUSEL ============================================== */}
      <div id="brands-carousel" className="logo-slider">
        <div className="logo-slider-inner">
          <div
            id="brand-slider"
            className="owl-carousel brand-slider custom-carousel owl-theme"
          >
            <div className="item m-t-15">
              {" "}
              <a href="#" className="image">
                {" "}
                <img
                  data-echo="assets/images/brands/brand1.png"
                  src="assets/images/blank.gif"
                  alt=""
                />{" "}
              </a>{" "}
            </div>
            {/*/.item*/}
            <div className="item m-t-10">
              {" "}
              <a href="#" className="image">
                {" "}
                <img
                  data-echo="assets/images/brands/brand2.png"
                  src="assets/images/blank.gif"
                  alt=""
                />{" "}
              </a>{" "}
            </div>
            {/*/.item*/}
            <div className="item">
              {" "}
              <a href="#" className="image">
                {" "}
                <img
                  data-echo="assets/images/brands/brand3.png"
                  src="assets/images/blank.gif"
                  alt=""
                />{" "}
              </a>{" "}
            </div>
            {/*/.item*/}
            <div className="item">
              {" "}
              <a href="#" className="image">
                {" "}
                <img
                  data-echo="assets/images/brands/brand4.png"
                  src="assets/images/blank.gif"
                  alt=""
                />{" "}
              </a>{" "}
            </div>
            {/*/.item*/}
            <div className="item">
              {" "}
              <a href="#" className="image">
                {" "}
                <img
                  data-echo="assets/images/brands/brand5.png"
                  src="assets/images/blank.gif"
                  alt=""
                />{" "}
              </a>{" "}
            </div>
            {/*/.item*/}
            <div className="item">
              {" "}
              <a href="#" className="image">
                {" "}
                <img
                  data-echo="assets/images/brands/brand6.png"
                  src="assets/images/blank.gif"
                  alt=""
                />{" "}
              </a>{" "}
            </div>
            {/*/.item*/}
            <div className="item">
              {" "}
              <a href="#" className="image">
                {" "}
                <img
                  data-echo="assets/images/brands/brand2.png"
                  src="assets/images/blank.gif"
                  alt=""
                />{" "}
              </a>{" "}
            </div>
            {/*/.item*/}
            <div className="item">
              {" "}
              <a href="#" className="image">
                {" "}
                <img
                  data-echo="assets/images/brands/brand4.png"
                  src="assets/images/blank.gif"
                  alt=""
                />{" "}
              </a>{" "}
            </div>
            {/*/.item*/}
            <div className="item">
              {" "}
              <a href="#" className="image">
                {" "}
                <img
                  data-echo="assets/images/brands/brand1.png"
                  src="assets/images/blank.gif"
                  alt=""
                />{" "}
              </a>{" "}
            </div>
            {/*/.item*/}
            <div className="item">
              {" "}
              <a href="#" className="image">
                {" "}
                <img
                  data-echo="assets/images/brands/brand5.png"
                  src="assets/images/blank.gif"
                  alt=""
                />{" "}
              </a>{" "}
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

<Footer></Footer>
      
    </div>
  )
}
