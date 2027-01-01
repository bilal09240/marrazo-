import React from 'react'
import Header from '../Header'
import Footer from '../Footer'
import { useEffect, useState } from "react";
import axios from 'axios';

import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Pagination } from 'swiper/modules';
import { useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { Autoplay,  Navigation } from 'swiper/modules';



export default function Detail() {
  const { id } = useParams();
  console.log(id)

  // NOTE: default to null so we can explicitly check "not loaded yet"
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProduct();
  }, [id]);

  const getProduct = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/getone-product/${id}`
      );

      // NOTE: guard against the API returning null/undefined data
      setProduct(response.data?.data ?? null);
    } catch (error) {
      console.log(error);
      setProduct(null);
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

    // NOTE: guard against missing product/product_id
    if (!product_id) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Product not available."
      });
      return;
    }

    const result = await Swal.fire({
      title: "Add to Cart?",
      text: "Do you want to add this product to your cart?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Add",
      cancelButtonText: "No",
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33"
    });

    if (!result.isConfirmed) {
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

      console.log(response.data);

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

  // NOTE: while the request is in flight, don't render anything that touches `product`
  if (loading) {
    return (
      <div>
        <Header></Header>
        <div className="container outer-top-xs outer-bottom-xs">
          <p>Loading product...</p>
        </div>
        <Footer></Footer>
      </div>
    );
  }

  // NOTE: if the API genuinely returned no product, show a friendly message
  // instead of crashing on product.image / product.name / etc.
  if (!product) {
    return (
      <div>
        <Header></Header>
        <div className="container outer-top-xs outer-bottom-xs">
          <p>Product not found.</p>
        </div>
        <Footer></Footer>
      </div>
    );
  }

  return (
    <div>
      <Header></Header>

      <>
        <div className="breadcrumb">
          <div className="container">
            <div className="breadcrumb-inner">
              <ul className="list-inline list-unstyled">
                <li>
                  <a href="#">Home</a>
                </li>
                <li>
                  <a href="#">Clothing</a>
                </li>
                <li className="active">Floral Print Buttoned</li>
              </ul>
            </div>
            {/* /.breadcrumb-inner */}
          </div>
          {/* /.container */}
        </div>
        {/* /.breadcrumb */}
        <div className="body-content outer-top-xs">
          <div className="container">
            <div className="row single-product">
              <div className="col-xs-12 col-sm-12 col-md-3 sidebar">
                <div className="sidebar-module-container">
                  <div className="home-banner outer-top-n outer-bottom-xs">
                    <img src="/assets/images/banners/LHS-banner.jpg" alt="Image" />
                  </div>
                  {/* ============================================== HOT DEALS ============================================== */}
                  <div className="sidebar-widget hot-deals outer-bottom-xs">
                    <h3 className="section-title">Hot deals</h3>
                    <div className="">
                        <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
       
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide> <div className="item">
                        <div className="products">
                          <div className="hot-deal-wrapper">
                            <div className="image">
                              <a href="#">
                                <img src="/assets/images/hot-deals/p13.jpg" alt="" />
                                <img
                                  src="/assets/images/hot-deals/p13_hover.jpg"
                                  alt=""
                                  className="hover-image"
                                />
                              </a>
                            </div>
                            <div className="sale-offer-tag">
                              <span>
                                49%
                                <br />
                                off
                              </span>
                            </div>
                            <div className="timing-wrapper">
                              <div className="box-wrapper">
                                <div className="date box">
                                  {" "}
                                  <span className="key">120</span>{" "}
                                  <span className="value">DAYS</span>{" "}
                                </div>
                              </div>
                              <div className="box-wrapper">
                                <div className="hour box">
                                  {" "}
                                  <span className="key">20</span>{" "}
                                  <span className="value">HRS</span>{" "}
                                </div>
                              </div>
                              <div className="box-wrapper">
                                <div className="minutes box">
                                  {" "}
                                  <span className="key">36</span>{" "}
                                  <span className="value">MINS</span>{" "}
                                </div>
                              </div>
                              <div className="box-wrapper">
                                <div className="seconds box">
                                  {" "}
                                  <span className="key">60</span>{" "}
                                  <span className="value">SEC</span>{" "}
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* /.hot-deal-wrapper */}
                          <div className="product-info text-left m-t-20">
                            <h3 className="name">
                              <a href="detail.html">Floral Print Buttoned</a>
                            </h3>
                            <div className="rating rateit-small" />
                            <div className="product-price">
                              {" "}
                              <span className="price"> $600.00 </span>{" "}
                              <span className="price-before-discount">$800.00</span>{" "}
                            </div>
                            {/* /.product-price */}
                          </div>
                          {/* /.product-info */}
                          <div className="cart clearfix animate-effect">
                            <div className="action">
                              <div className="add-cart-button btn-group">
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
                              </div>
                            </div>
                            {/* /.action */}
                          </div>
                          {/* /.cart */}
                        </div>
                      </div></SwiperSlide>
        <SwiperSlide> <div className="item">
                        <div className="products">
                          <div className="hot-deal-wrapper">
                            <div className="image">
                              <a href="#">
                                <img src="/assets/images/hot-deals/p14.jpg" alt="" />
                                <img
                                  src="/assets/images/hot-deals/p14_hover.jpg"
                                  alt=""
                                  className="hover-image"
                                />
                              </a>
                            </div>
                            <div className="sale-offer-tag">
                              <span>
                                35%
                                <br />
                                off
                              </span>
                            </div>
                            <div className="timing-wrapper">
                              <div className="box-wrapper">
                                <div className="date box">
                                  {" "}
                                  <span className="key">120</span>{" "}
                                  <span className="value">Days</span>{" "}
                                </div>
                              </div>
                              <div className="box-wrapper">
                                <div className="hour box">
                                  {" "}
                                  <span className="key">20</span>{" "}
                                  <span className="value">HRS</span>{" "}
                                </div>
                              </div>
                              <div className="box-wrapper">
                                <div className="minutes box">
                                  {" "}
                                  <span className="key">36</span>{" "}
                                  <span className="value">MINS</span>{" "}
                                </div>
                              </div>
                              <div className="box-wrapper">
                                <div className="seconds box">
                                  {" "}
                                  <span className="key">60</span>{" "}
                                  <span className="value">SEC</span>{" "}
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* /.hot-deal-wrapper */}
                          <div className="product-info text-left m-t-20">
                            <h3 className="name">
                              <a href="detail.html">Floral Print Buttoned</a>
                            </h3>
                            <div className="rating rateit-small" />
                            <div className="product-price">
                              {" "}
                              <span className="price"> $600.00 </span>{" "}
                              <span className="price-before-discount">$800.00</span>{" "}
                            </div>
                            {/* /.product-price */}
                          </div>
                          {/* /.product-info */}
                          <div className="cart clearfix animate-effect">
                            <div className="action">
                              <div className="add-cart-button btn-group">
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
                              </div>
                            </div>
                            {/* /.action */}
                          </div>
                          {/* /.cart */}
                        </div>
                      </div></SwiperSlide>
        <SwiperSlide>  <div className="item">
                        <div className="products">
                          <div className="hot-deal-wrapper">
                            <div className="image">
                              <a href="#">
                                <img src="/assets/images/hot-deals/p15.jpg" alt="" />
                                <img
                                  src="/assets/images/hot-deals/p15_hover.jpg"
                                  alt=""
                                  className="hover-image"
                                />
                              </a>
                            </div>
                            <div className="sale-offer-tag">
                              <span>
                                35%
                                <br />
                                off
                              </span>
                            </div>
                            <div className="timing-wrapper">
                              <div className="box-wrapper">
                                <div className="date box">
                                  {" "}
                                  <span className="key">120</span>{" "}
                                  <span className="value">Days</span>{" "}
                                </div>
                              </div>
                              <div className="box-wrapper">
                                <div className="hour box">
                                  {" "}
                                  <span className="key">20</span>{" "}
                                  <span className="value">HRS</span>{" "}
                                </div>
                              </div>
                              <div className="box-wrapper">
                                <div className="minutes box">
                                  {" "}
                                  <span className="key">36</span>{" "}
                                  <span className="value">MINS</span>{" "}
                                </div>
                              </div>
                              <div className="box-wrapper">
                                <div className="seconds box">
                                  {" "}
                                  <span className="key">60</span>{" "}
                                  <span className="value">SEC</span>{" "}
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* /.hot-deal-wrapper */}
                          <div className="product-info text-left m-t-20">
                            <h3 className="name">
                              <a href="detail.html">Floral Print Buttoned</a>
                            </h3>
                            <div className="rating rateit-small" />
                            <div className="product-price">
                              {" "}
                              <span className="price"> $600.00 </span>{" "}
                              <span className="price-before-discount">$800.00</span>{" "}
                            </div>
                            {/* /.product-price */}
                          </div>
                          {/* /.product-info */}
                          <div className="cart clearfix animate-effect">
                            <div className="action">
                              <div className="add-cart-button btn-group">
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
                              </div>
                            </div>
                            {/* /.action */}
                          </div>
                          {/* /.cart */}
                        </div>
                      </div></SwiperSlide>
       
      </Swiper>
                     
                     
                    
                    </div>
                    {/* /.sidebar-widget */}
                  </div>
                  {/* ============================================== HOT DEALS: END ============================================== */}
                  {/* ============================================== Testimonials============================================== */}
                  <div className="sidebar-widget  outer-top-vs ">
                    <div id="advertisement" className="advertisement">
                      <Swiper
                        spaceBetween={30}
                        pagination={{
                          clickable: true,
                        }}
                        modules={[Pagination]}
                        className="mySwiper"
                      >
                        <SwiperSlide>
                          <div className="item">
                            <div className="avatar">
                              <img
                                src="/assets/images/testimonials/member1.png"
                                alt="Image"
                              />
                            </div>
                            <div className="testimonials">
                              <em>"</em> Vtae sodales aliq uam morbi non sem lacus port
                              mollis. Nunc condime tum metus eud molest sed consectetuer.
                              <em>"</em>
                            </div>
                            <div className="clients_author">
                              John Doe <span>Abc Company</span>{" "}
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="item">
                            <div className="avatar">
                              <img
                                src="assets/images/testimonials/member3.png"
                                alt="Image"
                              />
                            </div>
                            <div className="testimonials">
                              <em>"</em>Vtae sodales aliq uam morbi non sem lacus port
                              mollis. Nunc condime tum metus eud molest sed consectetuer.
                              <em>"</em>
                            </div>
                            <div className="clients_author">
                              Stephen Doe <span>Xperia Designs</span>{" "}
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="item">
                            <div className="avatar">
                              <img
                                src="assets/images/testimonials/member2.png"
                                alt="Image"
                              />
                            </div>
                            <div className="testimonials">
                              <em>"</em> Vtae sodales aliq uam morbi non sem lacus port
                              mollis. Nunc condime tum metus eud molest sed consectetuer.
                              <em>"</em>
                            </div>
                            <div className="clients_author">
                              Saraha Smith <span>Datsun &amp; Co</span>{" "}
                            </div>
                          </div>
                        </SwiperSlide>
                      </Swiper>
                    </div>
                    {/* /.owl-carousel */}
                  </div>
                  {/* ============================================== Testimonials: END ============================================== */}
                </div>
              </div>
              {/* /.sidebar */}
              <div className="col-xs-12 col-sm-12 col-md-9 rht-col">
                <div className="detail-block">
                  <div className="row">
                    <div className="col-xs-12 col-sm-12 col-md-4 col-lg-4 gallery-holder">
                      <div className="product-item-holder size-big single-product-gallery small-gallery">
                        <div id="owl-single-product">
                          <Swiper
                            pagination={{
                              dynamicBullets: true,
                            }}
                            modules={[Pagination]}
                            className="mySwiper"
                          >
                            <SwiperSlide>
                              <div className="single-product-gallery-item" id="slide1">
                                <a
                                  data-lightbox="image-1"
                                  data-title="Gallery"
                                  href="assets/images/products/p1.jpg"
                                >
                                  <img
                                    className="img-responsive"
                                    /* NOTE: optional chaining — product is guaranteed non-null here,
                                       but keep this pattern defensive in case fields are missing */
                                    src={
                                      product?.image
                                        ? `${process.env.REACT_APP_API_URL}/uploads/${product.image}`
                                        : `${process.env.REACT_APP_API_URL}/uploads/no-img.jpg`
                                    }
                                    onError={(e) => {
                                      e.currentTarget.onerror = null;
                                      e.currentTarget.src = `${process.env.REACT_APP_API_URL}/uploads/no-img.jpg`;
                                    }}
                                    alt={product?.name || "Product image"}
                                    data-echo="assets/images/products/p1.jpg"
                                  />
                                </a>
                              </div>
                            </SwiperSlide>
                          </Swiper>
                        </div>
                        {/* /.single-product-slider */}
                        <div className="single-product-gallery-thumbs gallery-thumbs">
                          <div id="owl-single-product-thumbnails">
                            <Swiper
                              spaceBetween={30}
                              pagination={{
                                clickable: true,
                              }}
                              modules={[Pagination]}
                              className="mySwiper"
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                                <SwiperSlide key={n}>
                                  <div className="item">
                                    <a
                                      className={`horizontal-thumb${n === 1 ? " active" : ""}`}
                                      data-target="#owl-single-product"
                                      data-slide={n}
                                      href={`#slide${n}`}
                                    >
                                      <img
                                        className="img-responsive"
                                        alt=""
                                        src="assets/images/blank.gif"
                                        data-echo={`assets/images/products/p${n}.jpg`}
                                      />
                                    </a>
                                  </div>
                                </SwiperSlide>
                              ))}
                            </Swiper>
                          </div>
                          {/* /#owl-single-product-thumbnails */}
                        </div>
                        {/* /.gallery-thumbs */}
                      </div>
                      {/* /.single-product-gallery */}
                    </div>
                    {/* /.gallery-holder */}
                    <div className="col-sm-12 col-md-8 col-lg-8 product-info-block">
                      <div className="product-info">
                        <h1 className="name">{product?.name}</h1>
                        <div className="rating-reviews m-t-20">
                          <div className="row">
                            <div className="col-lg-12">
                              <div className="pull-left">
                                <div className="rating rateit-small" />
                              </div>
                              <div className="pull-left">
                                <div className="reviews">
                                  <a href="#" className="lnk">
                                    (13 Reviews)
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* /.row */}
                        </div>
                        {/* /.rating-reviews */}
                        <div className="stock-container info-container m-t-10">
                          <div className="row">
                            <div className="col-lg-12">
                              <div className="pull-left">
                                <div className="stock-box">
                                  <span className="label">Availability :</span>
                                </div>
                              </div>
                              <div className="pull-left">
                                <div className="stock-box">
                                  <span className="value">In Stock</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* /.row */}
                        </div>
                        {/* /.stock-container */}
                        <div className="description-container m-t-20">
                          <p>{product?.description}</p>
                        </div>
                        {/* /.description-container */}
                        <div className="price-container info-container m-t-30">
                          <div className="row">
                            <div className="col-sm-6 col-xs-6">
                              <div className="price-box">
                                <span className="price">₹{product?.discount_amount.toLocaleString("en-IN")}</span>
                                <span className="price-strike">₹{product?.price.toLocaleString("en-IN")}</span>
                              </div>
                            </div>
                            <div className="col-sm-6 col-xs-6">
                              <div className="favorite-button m-t-5">
                                <a
                                  className="btn btn-primary"
                                  data-toggle="tooltip"
                                  data-placement="right"
                                  title="Wishlist"
                                  href="#"
                                >
                                  <i className="fa fa-heart" />
                                </a>
                                <a
                                  className="btn btn-primary"
                                  data-toggle="tooltip"
                                  data-placement="right"
                                  title="Add to Compare"
                                  href="#"
                                >
                                  <i className="fa fa-signal" />
                                </a>
                                <a
                                  className="btn btn-primary"
                                  data-toggle="tooltip"
                                  data-placement="right"
                                  title="E-mail"
                                  href="#"
                                >
                                  <i className="fa fa-envelope" />
                                </a>
                              </div>
                            </div>
                          </div>
                          {/* /.row */}
                        </div>
                        {/* /.price-container */}
                        <div className="quantity-container info-container">
                          <div className="row">
                            <div className="qty">
                              <span className="label">Qty :</span>
                            </div>
                            <div className="qty-count">
                              <div className="cart-quantity">
                                <div className="quant-input">
                                  <div className="arrows">
                                    <div className="arrow plus gradient">
                                      <span className="ir">
                                        <i className="icon fa fa-sort-asc" />
                                      </span>
                                    </div>
                                    <div className="arrow minus gradient">
                                      <span className="ir">
                                        <i className="icon fa fa-sort-desc" />
                                      </span>
                                    </div>
                                  </div>
                                  <input type="text" defaultValue={1} />
                                </div>
                              </div>
                            </div>
                            <div className="add-btn">
                              <button
                                onClick={() => handleAddCart(product?._id)}
                                className="btn btn-primary"
                              >
                                <i className="fa fa-shopping-cart inner-right-vs" />{" "}
                                ADD TO CART
                              </button>
                            </div>
                          </div>
                          {/* /.row */}
                        </div>
                        {/* /.quantity-container */}
                      </div>
                      {/* /.product-info */}
                    </div>
                    {/* /.col-sm-7 */}
                  </div>
                  {/* /.row */}
                </div>
              </div>
              {/* /.col */}
              <div className="clearfix" />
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
                    <a href="#" className="image">
                      <img
                        data-echo="assets/images/brands/brand1.png"
                        src="assets/images/blank.gif"
                        alt=""
                      />
                    </a>
                  </div>
                  <div className="item m-t-10">
                    <a href="#" className="image">
                      <img
                        data-echo="assets/images/brands/brand2.png"
                        src="assets/images/blank.gif"
                        alt=""
                      />
                    </a>
                  </div>
                  <div className="item">
                    <a href="#" className="image">
                      <img
                        data-echo="assets/images/brands/brand3.png"
                        src="assets/images/blank.gif"
                        alt=""
                      />
                    </a>
                  </div>
                  <div className="item">
                    <a href="#" className="image">
                      <img
                        data-echo="assets/images/brands/brand4.png"
                        src="assets/images/blank.gif"
                        alt=""
                      />
                    </a>
                  </div>
                  <div className="item">
                    <a href="#" className="image">
                      <img
                        data-echo="assets/images/brands/brand5.png"
                        src="assets/images/blank.gif"
                        alt=""
                      />
                    </a>
                  </div>
                  <div className="item">
                    <a href="#" className="image">
                      <img
                        data-echo="assets/images/brands/brand6.png"
                        src="assets/images/blank.gif"
                        alt=""
                      />
                    </a>
                  </div>
                  <div className="item">
                    <a href="#" className="image">
                      <img
                        data-echo="assets/images/brands/brand2.png"
                        src="assets/images/blank.gif"
                        alt=""
                      />
                    </a>
                  </div>
                  <div className="item">
                    <a href="#" className="image">
                      <img
                        data-echo="assets/images/brands/brand4.png"
                        src="assets/images/blank.gif"
                        alt=""
                      />
                    </a>
                  </div>
                  <div className="item">
                    <a href="#" className="image">
                      <img
                        data-echo="assets/images/brands/brand1.png"
                        src="assets/images/blank.gif"
                        alt=""
                      />
                    </a>
                  </div>
                  <div className="item">
                    <a href="#" className="image">
                      <img
                        data-echo="assets/images/brands/brand5.png"
                        src="assets/images/blank.gif"
                        alt=""
                      />
                    </a>
                  </div>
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

      <Footer></Footer>
    </div>
  )
}