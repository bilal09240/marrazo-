import React from 'react'
import Header from '../Header'
import Footer from '../Footer'
import { Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react';
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";



export default function Categorys() {
      const navigate = useNavigate();

  const { id } = useParams();
    const [products, setProducts] = useState([]);
      console.log(id);

  useEffect(() => {
     console.log("useEffect called");
    getProducts();
  }, [id]);

  const getProducts = async () => {
    try {
      console.log(process.env.REACT_APP_API_URL);
console.log(`${process.env.REACT_APP_API_URL}/products/category/${id}`);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/products/category/${id}`
      );

      console.log("CHAI",response.data);
      setProducts(response.data.data);

    } catch (error) {
      console.log(error);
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
        <div className="col-xs-12 col-sm-12 col-md-3 sidebar">
          {/* ================================== TOP NAVIGATION ================================== */}
          <div className="side-menu animate-dropdown outer-bottom-xs">
            <div className="head">
              <i className="icon fa fa-align-justify fa-fw" /> Categories
            </div>
            <nav className="yamm megamenu-horizontal">
              <ul className="nav">
                <li className="dropdown menu-item">
                  {" "}
                  <a
                    href="#"
                    className="dropdown-toggle"
                    data-toggle="dropdown"
                  >
                    <i className="icon fa fa-shopping-bag" aria-hidden="true" />
                    Clothing
                  </a>
                  <ul className="dropdown-menu mega-menu">
                    <li className="yamm-content">
                      <div className="row">
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Dresses</a>
                            </li>
                            <li>
                              <a href="#">Shoes </a>
                            </li>
                            <li>
                              <a href="#">Jackets</a>
                            </li>
                            <li>
                              <a href="#">Sunglasses</a>
                            </li>
                            <li>
                              <a href="#">Sport Wear</a>
                            </li>
                            <li>
                              <a href="#">Blazers</a>
                            </li>
                            <li>
                              <a href="#">Shirts</a>
                            </li>
                            <li>
                              <a href="#">Shorts</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Handbags</a>
                            </li>
                            <li>
                              <a href="#">Jwellery</a>
                            </li>
                            <li>
                              <a href="#">Swimwear </a>
                            </li>
                            <li>
                              <a href="#">Tops</a>
                            </li>
                            <li>
                              <a href="#">Flats</a>
                            </li>
                            <li>
                              <a href="#">Shoes</a>
                            </li>
                            <li>
                              <a href="#">Winter Wear</a>
                            </li>
                            <li>
                              <a href="#">Night Suits</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Toys &amp; Games</a>
                            </li>
                            <li>
                              <a href="#">Jeans</a>
                            </li>
                            <li>
                              <a href="#">Shirts</a>
                            </li>
                            <li>
                              <a href="#">Shoes</a>
                            </li>
                            <li>
                              <a href="#">School Bags</a>
                            </li>
                            <li>
                              <a href="#">Lunch Box</a>
                            </li>
                            <li>
                              <a href="#">Footwear</a>
                            </li>
                            <li>
                              <a href="#">Wipes</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Sandals </a>
                            </li>
                            <li>
                              <a href="#">Shorts</a>
                            </li>
                            <li>
                              <a href="#">Dresses</a>
                            </li>
                            <li>
                              <a href="#">Jwellery</a>
                            </li>
                            <li>
                              <a href="#">Bags</a>
                            </li>
                            <li>
                              <a href="#">Night Dress</a>
                            </li>
                            <li>
                              <a href="#">Swim Wear</a>
                            </li>
                            <li>
                              <a href="#">Toys</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                      </div>
                      {/* /.row */}
                    </li>
                    {/* /.yamm-content */}
                  </ul>
                  {/* /.dropdown-menu */}{" "}
                </li>
                {/* /.menu-item */}
                <li className="dropdown menu-item">
                  {" "}
                  <a
                    href="#"
                    className="dropdown-toggle"
                    data-toggle="dropdown"
                  >
                    <i className="icon fa fa-laptop" aria-hidden="true" />
                    Electronics
                  </a>
                  {/* ================================== MEGAMENU VERTICAL ================================== */}
                  <ul className="dropdown-menu mega-menu">
                    <li className="yamm-content">
                      <div className="row">
                        <div className="col-xs-12 col-sm-12 col-lg-4">
                          <ul>
                            <li>
                              <a href="#">Gaming</a>
                            </li>
                            <li>
                              <a href="#">Laptop Skins</a>
                            </li>
                            <li>
                              <a href="#">Apple</a>
                            </li>
                            <li>
                              <a href="#">Dell</a>
                            </li>
                            <li>
                              <a href="#">Lenovo</a>
                            </li>
                            <li>
                              <a href="#">Microsoft</a>
                            </li>
                            <li>
                              <a href="#">Asus</a>
                            </li>
                            <li>
                              <a href="#">Adapters</a>
                            </li>
                            <li>
                              <a href="#">Batteries</a>
                            </li>
                            <li>
                              <a href="#">Cooling Pads</a>
                            </li>
                          </ul>
                        </div>
                        <div className="col-xs-12 col-sm-12 col-lg-4">
                          <ul>
                            <li>
                              <a href="#">Routers &amp; Modems</a>
                            </li>
                            <li>
                              <a href="#">CPUs, Processors</a>
                            </li>
                            <li>
                              <a href="#">PC Gaming Store</a>
                            </li>
                            <li>
                              <a href="#">Graphics Cards</a>
                            </li>
                            <li>
                              <a href="#">Components</a>
                            </li>
                            <li>
                              <a href="#">Webcam</a>
                            </li>
                            <li>
                              <a href="#">Memory (RAM)</a>
                            </li>
                            <li>
                              <a href="#">Motherboards</a>
                            </li>
                            <li>
                              <a href="#">Keyboards</a>
                            </li>
                            <li>
                              <a href="#">Headphones</a>
                            </li>
                          </ul>
                        </div>
                        <div className="dropdown-banner-holder">
                          {" "}
                          <a href="#">
                            <img
                              alt=""
                              src="assets/images/banners/banner-side.png"
                            />
                          </a>{" "}
                        </div>
                      </div>
                      {/* /.row */}
                    </li>
                    {/* /.yamm-content */}
                  </ul>
                  {/* /.dropdown-menu */}
                  {/* ================================== MEGAMENU VERTICAL ================================== */}{" "}
                </li>
                {/* /.menu-item */}
                <li className="dropdown menu-item">
                  {" "}
                  <a
                    href="#"
                    className="dropdown-toggle"
                    data-toggle="dropdown"
                  >
                    <i className="icon fa fa-paw" aria-hidden="true" />
                    Shoes
                  </a>
                  <ul className="dropdown-menu mega-menu">
                    <li className="yamm-content">
                      <div className="row">
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Dresses</a>
                            </li>
                            <li>
                              <a href="#">Shoes </a>
                            </li>
                            <li>
                              <a href="#">Jackets</a>
                            </li>
                            <li>
                              <a href="#">Sunglasses</a>
                            </li>
                            <li>
                              <a href="#">Sport Wear</a>
                            </li>
                            <li>
                              <a href="#">Blazers</a>
                            </li>
                            <li>
                              <a href="#">Shirts</a>
                            </li>
                            <li>
                              <a href="#">Shorts</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Handbags</a>
                            </li>
                            <li>
                              <a href="#">Jwellery</a>
                            </li>
                            <li>
                              <a href="#">Swimwear </a>
                            </li>
                            <li>
                              <a href="#">Tops</a>
                            </li>
                            <li>
                              <a href="#">Flats</a>
                            </li>
                            <li>
                              <a href="#">Shoes</a>
                            </li>
                            <li>
                              <a href="#">Winter Wear</a>
                            </li>
                            <li>
                              <a href="#">Night Suits</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Toys &amp; Games</a>
                            </li>
                            <li>
                              <a href="#">Jeans</a>
                            </li>
                            <li>
                              <a href="#">Shirts</a>
                            </li>
                            <li>
                              <a href="#">Shoes</a>
                            </li>
                            <li>
                              <a href="#">School Bags</a>
                            </li>
                            <li>
                              <a href="#">Lunch Box</a>
                            </li>
                            <li>
                              <a href="#">Footwear</a>
                            </li>
                            <li>
                              <a href="#">Wipes</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Sandals </a>
                            </li>
                            <li>
                              <a href="#">Shorts</a>
                            </li>
                            <li>
                              <a href="#">Dresses</a>
                            </li>
                            <li>
                              <a href="#">Jwellery</a>
                            </li>
                            <li>
                              <a href="#">Bags</a>
                            </li>
                            <li>
                              <a href="#">Night Dress</a>
                            </li>
                            <li>
                              <a href="#">Swim Wear</a>
                            </li>
                            <li>
                              <a href="#">Toys</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                      </div>
                      {/* /.row */}
                    </li>
                    {/* /.yamm-content */}
                  </ul>
                  {/* /.dropdown-menu */}{" "}
                </li>
                {/* /.menu-item */}
                <li className="dropdown menu-item">
                  {" "}
                  <a
                    href="#"
                    className="dropdown-toggle"
                    data-toggle="dropdown"
                  >
                    <i className="icon fa fa-clock-o" />
                    Watches
                  </a>
                  <ul className="dropdown-menu mega-menu">
                    <li className="yamm-content">
                      <div className="row">
                        <div className="col-xs-12 col-sm-12 col-lg-4">
                          <ul>
                            <li>
                              <a href="#">Gaming</a>
                            </li>
                            <li>
                              <a href="#">Laptop Skins</a>
                            </li>
                            <li>
                              <a href="#">Apple</a>
                            </li>
                            <li>
                              <a href="#">Dell</a>
                            </li>
                            <li>
                              <a href="#">Lenovo</a>
                            </li>
                            <li>
                              <a href="#">Microsoft</a>
                            </li>
                            <li>
                              <a href="#">Asus</a>
                            </li>
                            <li>
                              <a href="#">Adapters</a>
                            </li>
                            <li>
                              <a href="#">Batteries</a>
                            </li>
                            <li>
                              <a href="#">Cooling Pads</a>
                            </li>
                          </ul>
                        </div>
                        <div className="col-xs-12 col-sm-12 col-lg-4">
                          <ul>
                            <li>
                              <a href="#">Routers &amp; Modems</a>
                            </li>
                            <li>
                              <a href="#">CPUs, Processors</a>
                            </li>
                            <li>
                              <a href="#">PC Gaming Store</a>
                            </li>
                            <li>
                              <a href="#">Graphics Cards</a>
                            </li>
                            <li>
                              <a href="#">Components</a>
                            </li>
                            <li>
                              <a href="#">Webcam</a>
                            </li>
                            <li>
                              <a href="#">Memory (RAM)</a>
                            </li>
                            <li>
                              <a href="#">Motherboards</a>
                            </li>
                            <li>
                              <a href="#">Keyboards</a>
                            </li>
                            <li>
                              <a href="#">Headphones</a>
                            </li>
                          </ul>
                        </div>
                        <div className="dropdown-banner-holder">
                          {" "}
                          <a href="#">
                            <img
                              alt=""
                              src="assets/images/banners/banner-side.png"
                            />
                          </a>{" "}
                        </div>
                      </div>
                      {/* /.row */}
                    </li>
                    {/* /.yamm-content */}
                  </ul>
                  {/* /.dropdown-menu */}{" "}
                </li>
                {/* /.menu-item */}
                <li className="dropdown menu-item">
                  {" "}
                  <a
                    href="#"
                    className="dropdown-toggle"
                    data-toggle="dropdown"
                  >
                    <i className="icon fa fa-diamond" />
                    Jewellery
                  </a>
                  <ul className="dropdown-menu mega-menu">
                    <li className="yamm-content">
                      <div className="row">
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Dresses</a>
                            </li>
                            <li>
                              <a href="#">Shoes </a>
                            </li>
                            <li>
                              <a href="#">Jackets</a>
                            </li>
                            <li>
                              <a href="#">Sunglasses</a>
                            </li>
                            <li>
                              <a href="#">Sport Wear</a>
                            </li>
                            <li>
                              <a href="#">Blazers</a>
                            </li>
                            <li>
                              <a href="#">Shirts</a>
                            </li>
                            <li>
                              <a href="#">Shorts</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Handbags</a>
                            </li>
                            <li>
                              <a href="#">Jwellery</a>
                            </li>
                            <li>
                              <a href="#">Swimwear </a>
                            </li>
                            <li>
                              <a href="#">Tops</a>
                            </li>
                            <li>
                              <a href="#">Flats</a>
                            </li>
                            <li>
                              <a href="#">Shoes</a>
                            </li>
                            <li>
                              <a href="#">Winter Wear</a>
                            </li>
                            <li>
                              <a href="#">Night Suits</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Toys &amp; Games</a>
                            </li>
                            <li>
                              <a href="#">Jeans</a>
                            </li>
                            <li>
                              <a href="#">Shirts</a>
                            </li>
                            <li>
                              <a href="#">Shoes</a>
                            </li>
                            <li>
                              <a href="#">School Bags</a>
                            </li>
                            <li>
                              <a href="#">Lunch Box</a>
                            </li>
                            <li>
                              <a href="#">Footwear</a>
                            </li>
                            <li>
                              <a href="#">Wipes</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                        <div className="col-sm-12 col-md-3">
                          <ul className="links list-unstyled">
                            <li>
                              <a href="#">Sandals </a>
                            </li>
                            <li>
                              <a href="#">Shorts</a>
                            </li>
                            <li>
                              <a href="#">Dresses</a>
                            </li>
                            <li>
                              <a href="#">Jwellery</a>
                            </li>
                            <li>
                              <a href="#">Bags</a>
                            </li>
                            <li>
                              <a href="#">Night Dress</a>
                            </li>
                            <li>
                              <a href="#">Swim Wear</a>
                            </li>
                            <li>
                              <a href="#">Toys</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.col */}
                      </div>
                      {/* /.row */}
                    </li>
                    {/* /.yamm-content */}
                  </ul>
                  {/* /.dropdown-menu */}{" "}
                </li>
                {/* /.menu-item */}
                <li className="dropdown menu-item">
                  {" "}
                  <a
                    href="#"
                    className="dropdown-toggle"
                    data-toggle="dropdown"
                  >
                    <i className="icon fa fa-heartbeat" />
                    Health and Beauty
                  </a>
                  <ul className="dropdown-menu mega-menu">
                    <li className="yamm-content">
                      <div className="row">
                        <div className="col-xs-12 col-sm-12 col-lg-4">
                          <ul>
                            <li>
                              <a href="#">Gaming</a>
                            </li>
                            <li>
                              <a href="#">Laptop Skins</a>
                            </li>
                            <li>
                              <a href="#">Apple</a>
                            </li>
                            <li>
                              <a href="#">Dell</a>
                            </li>
                            <li>
                              <a href="#">Lenovo</a>
                            </li>
                            <li>
                              <a href="#">Microsoft</a>
                            </li>
                            <li>
                              <a href="#">Asus</a>
                            </li>
                            <li>
                              <a href="#">Adapters</a>
                            </li>
                            <li>
                              <a href="#">Batteries</a>
                            </li>
                            <li>
                              <a href="#">Cooling Pads</a>
                            </li>
                          </ul>
                        </div>
                        <div className="col-xs-12 col-sm-12 col-lg-4">
                          <ul>
                            <li>
                              <a href="#">Routers &amp; Modems</a>
                            </li>
                            <li>
                              <a href="#">CPUs, Processors</a>
                            </li>
                            <li>
                              <a href="#">PC Gaming Store</a>
                            </li>
                            <li>
                              <a href="#">Graphics Cards</a>
                            </li>
                            <li>
                              <a href="#">Components</a>
                            </li>
                            <li>
                              <a href="#">Webcam</a>
                            </li>
                            <li>
                              <a href="#">Memory (RAM)</a>
                            </li>
                            <li>
                              <a href="#">Motherboards</a>
                            </li>
                            <li>
                              <a href="#">Keyboards</a>
                            </li>
                            <li>
                              <a href="#">Headphones</a>
                            </li>
                          </ul>
                        </div>
                        <div className="dropdown-banner-holder">
                          {" "}
                          <a href="#">
                            <img
                              alt=""
                              src="assets/images/banners/banner-side.png"
                            />
                          </a>{" "}
                        </div>
                      </div>
                      {/* /.row */}
                    </li>
                    {/* /.yamm-content */}
                  </ul>
                  {/* /.dropdown-menu */}{" "}
                </li>
                {/* /.menu-item */}
                <li className="dropdown menu-item">
                  {" "}
                  <a
                    href="#"
                    className="dropdown-toggle"
                    data-toggle="dropdown"
                  >
                    <i className="icon fa fa-paper-plane" />
                    Kids and Babies
                  </a>
                  {/* /.dropdown-menu */}{" "}
                </li>
                {/* /.menu-item */}
                <li className="dropdown menu-item">
                  {" "}
                  <a
                    href="#"
                    className="dropdown-toggle"
                    data-toggle="dropdown"
                  >
                    <i className="icon fa fa-futbol-o" />
                    Sports
                  </a>
                  {/* ================================== MEGAMENU VERTICAL ================================== */}
                  {/* /.dropdown-menu */}
                  {/* ================================== MEGAMENU VERTICAL ================================== */}{" "}
                </li>
                {/* /.menu-item */}
                <li className="dropdown menu-item">
                  {" "}
                  <a
                    href="#"
                    className="dropdown-toggle"
                    data-toggle="dropdown"
                  >
                    <i className="icon fa fa-envira" />
                    Home and Garden
                  </a>
                  {/* /.dropdown-menu */}{" "}
                </li>
                {/* /.menu-item */}
              </ul>
              {/* /.nav */}
            </nav>
            {/* /.megamenu-horizontal */}
          </div>
          {/* /.side-menu */}
          {/* ================================== TOP NAVIGATION : END ================================== */}
          <div className="sidebar-module-container">
            <div className="sidebar-filter">
              {/* ============================================== SIDEBAR CATEGORY ============================================== */}
              <div className="sidebar-widget">
                <h3 className="section-title">Shop by</h3>
                <div className="widget-header">
                  <h4 className="widget-title">Category</h4>
                </div>
                <div className="sidebar-widget-body">
                  <div className="accordion">
                    <div className="accordion-group">
                      <div className="accordion-heading">
                        {" "}
                        <a
                          href="#collapseOne"
                          data-toggle="collapse"
                          className="accordion-toggle collapsed"
                        >
                          {" "}
                          Camera{" "}
                        </a>{" "}
                      </div>
                      {/* /.accordion-heading */}
                      <div
                        className="accordion-body collapse"
                        id="collapseOne"
                        style={{ height: 0 }}
                      >
                        <div className="accordion-inner">
                          <ul>
                            <li>
                              <a href="#">gaming</a>
                            </li>
                            <li>
                              <a href="#">office</a>
                            </li>
                            <li>
                              <a href="#">kids</a>
                            </li>
                            <li>
                              <a href="#">for women</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.accordion-inner */}
                      </div>
                      {/* /.accordion-body */}
                    </div>
                    {/* /.accordion-group */}
                    <div className="accordion-group">
                      <div className="accordion-heading">
                        {" "}
                        <a
                          href="#collapseTwo"
                          data-toggle="collapse"
                          className="accordion-toggle collapsed"
                        >
                          {" "}
                          Desktops{" "}
                        </a>{" "}
                      </div>
                      {/* /.accordion-heading */}
                      <div
                        className="accordion-body collapse"
                        id="collapseTwo"
                        style={{ height: 0 }}
                      >
                        <div className="accordion-inner">
                          <ul>
                            <li>
                              <a href="#">gaming</a>
                            </li>
                            <li>
                              <a href="#">office</a>
                            </li>
                            <li>
                              <a href="#">kids</a>
                            </li>
                            <li>
                              <a href="#">for women</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.accordion-inner */}
                      </div>
                      {/* /.accordion-body */}
                    </div>
                    {/* /.accordion-group */}
                    <div className="accordion-group">
                      <div className="accordion-heading">
                        {" "}
                        <a
                          href="#collapseThree"
                          data-toggle="collapse"
                          className="accordion-toggle collapsed"
                        >
                          {" "}
                          Pants{" "}
                        </a>{" "}
                      </div>
                      {/* /.accordion-heading */}
                      <div
                        className="accordion-body collapse"
                        id="collapseThree"
                        style={{ height: 0 }}
                      >
                        <div className="accordion-inner">
                          <ul>
                            <li>
                              <a href="#">gaming</a>
                            </li>
                            <li>
                              <a href="#">office</a>
                            </li>
                            <li>
                              <a href="#">kids</a>
                            </li>
                            <li>
                              <a href="#">for women</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.accordion-inner */}
                      </div>
                      {/* /.accordion-body */}
                    </div>
                    {/* /.accordion-group */}
                    <div className="accordion-group">
                      <div className="accordion-heading">
                        {" "}
                        <a
                          href="#collapseFour"
                          data-toggle="collapse"
                          className="accordion-toggle collapsed"
                        >
                          {" "}
                          Bags{" "}
                        </a>{" "}
                      </div>
                      {/* /.accordion-heading */}
                      <div
                        className="accordion-body collapse"
                        id="collapseFour"
                        style={{ height: 0 }}
                      >
                        <div className="accordion-inner">
                          <ul>
                            <li>
                              <a href="#">gaming</a>
                            </li>
                            <li>
                              <a href="#">office</a>
                            </li>
                            <li>
                              <a href="#">kids</a>
                            </li>
                            <li>
                              <a href="#">for women</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.accordion-inner */}
                      </div>
                      {/* /.accordion-body */}
                    </div>
                    {/* /.accordion-group */}
                    <div className="accordion-group">
                      <div className="accordion-heading">
                        {" "}
                        <a
                          href="#collapseFive"
                          data-toggle="collapse"
                          className="accordion-toggle collapsed"
                        >
                          {" "}
                          Hats{" "}
                        </a>{" "}
                      </div>
                      {/* /.accordion-heading */}
                      <div
                        className="accordion-body collapse"
                        id="collapseFive"
                        style={{ height: 0 }}
                      >
                        <div className="accordion-inner">
                          <ul>
                            <li>
                              <a href="#">gaming</a>
                            </li>
                            <li>
                              <a href="#">office</a>
                            </li>
                            <li>
                              <a href="#">kids</a>
                            </li>
                            <li>
                              <a href="#">for women</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.accordion-inner */}
                      </div>
                      {/* /.accordion-body */}
                    </div>
                    {/* /.accordion-group */}
                    <div className="accordion-group">
                      <div className="accordion-heading">
                        {" "}
                        <a
                          href="#collapseSix"
                          data-toggle="collapse"
                          className="accordion-toggle collapsed"
                        >
                          {" "}
                          Accessories{" "}
                        </a>{" "}
                      </div>
                      {/* /.accordion-heading */}
                      <div
                        className="accordion-body collapse"
                        id="collapseSix"
                        style={{ height: 0 }}
                      >
                        <div className="accordion-inner">
                          <ul>
                            <li>
                              <a href="#">gaming</a>
                            </li>
                            <li>
                              <a href="#">office</a>
                            </li>
                            <li>
                              <a href="#">kids</a>
                            </li>
                            <li>
                              <a href="#">for women</a>
                            </li>
                          </ul>
                        </div>
                        {/* /.accordion-inner */}
                      </div>
                      {/* /.accordion-body */}
                    </div>
                    {/* /.accordion-group */}
                  </div>
                  {/* /.accordion */}
                </div>
                {/* /.sidebar-widget-body */}
              </div>
              {/* /.sidebar-widget */}
              {/* ============================================== SIDEBAR CATEGORY : END ============================================== */}
              {/* ============================================== PRICE SILDER============================================== */}
              <div className="sidebar-widget">
                <div className="widget-header">
                  <h4 className="widget-title">Price Slider</h4>
                </div>
                <div className="sidebar-widget-body m-t-10">
                  <div className="price-range-holder">
                    {" "}
                    <span className="min-max">
                      {" "}
                      <span className="pull-left">$200.00</span>{" "}
                      <span className="pull-right">$800.00</span>{" "}
                    </span>
                    <input
                      type="text"
                      id="amount"
                      style={{
                        border: 0,
                        color: "#666666",
                        fontWeight: "bold",
                        textAlign: "center"
                      }}
                    />
                    <input
                      type="text"
                      className="price-slider"
                      defaultValue=""
                    />
                  </div>
                  {/* /.price-range-holder */}
                  <a href="#" className="lnk btn btn-primary">
                    Show Now
                  </a>{" "}
                </div>
                {/* /.sidebar-widget-body */}
              </div>
              {/* /.sidebar-widget */}
              {/* ============================================== PRICE SILDER : END ============================================== */}
              {/* ============================================== MANUFACTURES============================================== */}
              <div className="sidebar-widget">
                <div className="widget-header">
                  <h4 className="widget-title">Manufactures</h4>
                </div>
                <div className="sidebar-widget-body">
                  <ul className="list">
                    <li>
                      <a href="#">Forever 18</a>
                    </li>
                    <li>
                      <a href="#">Nike</a>
                    </li>
                    <li>
                      <a href="#">Dolce &amp; Gabbana</a>
                    </li>
                    <li>
                      <a href="#">Alluare</a>
                    </li>
                    <li>
                      <a href="#">Chanel</a>
                    </li>
                    <li>
                      <a href="#">Other Brand</a>
                    </li>
                  </ul>
                  {/*<a href="#" class="lnk btn btn-primary">Show Now</a>*/}
                </div>
                {/* /.sidebar-widget-body */}
              </div>
              {/* /.sidebar-widget */}
              {/* ============================================== MANUFACTURES: END ============================================== */}
              {/* ============================================== COLOR============================================== */}
              <div className="sidebar-widget">
                <div className="widget-header">
                  <h4 className="widget-title">Colors</h4>
                </div>
                <div className="sidebar-widget-body">
                  <ul className="list">
                    <li>
                      <a href="#">Red</a>
                    </li>
                    <li>
                      <a href="#">Blue</a>
                    </li>
                    <li>
                      <a href="#">Yellow</a>
                    </li>
                    <li>
                      <a href="#">Pink</a>
                    </li>
                    <li>
                      <a href="#">Brown</a>
                    </li>
                    <li>
                      <a href="#">Teal</a>
                    </li>
                  </ul>
                </div>
                {/* /.sidebar-widget-body */}
              </div>
              {/* /.sidebar-widget */}
              {/* ============================================== COLOR: END ============================================== */}
              {/* ============================================== COMPARE============================================== */}
             
              {/* /.sidebar-widget */}
              {/* ============================================== COMPARE: END ============================================== */}
              {/* ============================================== PRODUCT TAGS ============================================== */}
             
              {/* /.sidebar-widget */}
              {/* /.Testimonials */}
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
        <SwiperSlide> <div className="item">
                    <div className="avatar">
                      <img
                        src="/assets/images/testimonials/member1.png"
                        alt="Image"
                      />
                    </div>
                    <div className="testimonials">
                      <em>"</em> Vtae sodales aliq uam morbi non sem lacus port
                      mollis. Nunc condime tum metus eud molest sed
                      consectetuer. Sed quia non numquam eius modi tempora
                      incidunt ut labore et dolore.<em>"</em>
                    </div>
                    <div className="clients_author">
                      John Doe <span>Abc Company</span>{" "}
                    </div>
                    {/* /.container-fluid */}
                  </div></SwiperSlide>
        <SwiperSlide> <div className="item">
                    <div className="avatar">
                      <img
                        src="assets/images/testimonials/member3.png"
                        alt="Image"
                      />
                    </div>
                    <div className="testimonials">
                      <em>"</em>Vtae sodales aliq uam morbi non sem lacus port
                      mollis. Nunc condime tum metus eud molest sed
                      consectetuer. Sed quia non numquam eius modi tempora
                      incidunt ut labore et dolore.<em>"</em>
                    </div>
                    <div className="clients_author">
                      Stephen Doe <span>Xperia Designs</span>{" "}
                    </div>
                  </div></SwiperSlide>
        <SwiperSlide>  <div className="item">
                    <div className="avatar">
                      <img
                        src="assets/images/testimonials/member2.png"
                        alt="Image"
                      />
                    </div>
                    <div className="testimonials">
                      <em>"</em> Vtae sodales aliq uam morbi non sem lacus port
                      mollis. Nunc condime tum metus eud molest sed
                      consectetuer. Sed quia non numquam eius modi tempora
                      incidunt ut labore et dolore.<em>"</em>
                    </div>
                    <div className="clients_author">
                      Saraha Smith <span>Datsun &amp; Co</span>{" "}
                    </div>
                    {/* /.container-fluid */}
                  </div></SwiperSlide>
       
      </Swiper>
                 
                
                </div>
                {/* /.owl-carousel */}
              </div>
              {/* ============================================== Testimonials: END ============================================== */}
              {/* ============================================== NEWSLETTER ============================================== */}
             
              {/* /.sidebar-widget */}
              {/* ============================================== NEWSLETTER: END ============================================== */}
            </div>
            {/* /.sidebar-filter */}
          </div>
          {/* /.sidebar-module-container */}
        </div>
        {/* /.sidebar */}
        <div className="col-xs-12 col-sm-12 col-md-9 rht-col">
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
{products.map((item) => (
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
