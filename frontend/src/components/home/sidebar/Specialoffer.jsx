import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Autoplay } from 'swiper/modules';

export default function Specialoffer() {
    return (
        <div>
            <div className="sidebar-widget outer-bottom-small">
                <h3 className="section-title">Special Offer</h3>
                <div className="sidebar-widget-body outer-top-xs">
                    <div className="owl-carousel sidebar-carousel special-offer custom-carousel owl-theme outer-top-xs">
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
                            navigation={true}
                            modules={[Autoplay]}
                            className="mySwiper"
                        >
                            <SwiperSlide>
                                <div className="item">
                                    <div className="products special-product">
                                        <div className="product">
                                            <div className="product-micro">
                                                <div className="row product-micro-row">
                                                    <div className="col col-xs-5">
                                                        <div className="product-image">
                                                            <div className="image">
                                                                {" "}
                                                                <a href="#">
                                                                    {" "}
                                                                    <img
                                                                        src="assets/images/products/p5.jpg"
                                                                        alt=""
                                                                    />{" "}
                                                                </a>{" "}
                                                            </div>
                                                            {/* /.image */}
                                                        </div>
                                                        {/* /.product-image */}
                                                    </div>
                                                    {/* /.col */}
                                                    <div className="col col-xs-7">
                                                        <div className="product-info">
                                                            <h3 className="name">
                                                                <a href="#">Floral Print Shirt</a>
                                                            </h3>
                                                            <div className="rating rateit-small" />
                                                            <div className="product-price">
                                                                {" "}
                                                                <span className="price"> $450.99 </span>{" "}
                                                            </div>
                                                            {/* /.product-price */}
                                                        </div>
                                                    </div>
                                                    {/* /.col */}
                                                </div>
                                                {/* /.product-micro-row */}
                                            </div>
                                            {/* /.product-micro */}
                                        </div>
                                        <div className="product">
                                            <div className="product-micro">
                                                <div className="row product-micro-row">
                                                    <div className="col col-xs-5">
                                                        <div className="product-image">
                                                            <div className="image">
                                                                {" "}
                                                                <a href="#">
                                                                    {" "}
                                                                    <img
                                                                        src="assets/images/products/p9.jpg"
                                                                        alt=""
                                                                    />{" "}
                                                                </a>{" "}
                                                            </div>
                                                            {/* /.image */}
                                                        </div>
                                                        {/* /.product-image */}
                                                    </div>
                                                    {/* /.col */}
                                                    <div className="col col-xs-7">
                                                        <div className="product-info">
                                                            <h3 className="name">
                                                                <a href="#">Floral Print Shirt</a>
                                                            </h3>
                                                            <div className="rating rateit-small" />
                                                            <div className="product-price">
                                                                {" "}
                                                                <span className="price"> $450.99 </span>{" "}
                                                            </div>
                                                            {/* /.product-price */}
                                                        </div>
                                                    </div>
                                                    {/* /.col */}
                                                </div>
                                                {/* /.product-micro-row */}
                                            </div>
                                            {/* /.product-micro */}
                                        </div>
                                        <div className="product">
                                            <div className="product-micro">
                                                <div className="row product-micro-row">
                                                    <div className="col col-xs-5">
                                                        <div className="product-image">
                                                            <div className="image">
                                                                {" "}
                                                                <a href="#">
                                                                    {" "}
                                                                    <img
                                                                        src="assets/images/products/p11.jpg"
                                                                        alt=""
                                                                    />{" "}
                                                                </a>{" "}
                                                            </div>
                                                            {/* /.image */}
                                                        </div>
                                                        {/* /.product-image */}
                                                    </div>
                                                    {/* /.col */}
                                                    <div className="col col-xs-7">
                                                        <div className="product-info">
                                                            <h3 className="name">
                                                                <a href="#">Floral Print Shirt</a>
                                                            </h3>
                                                            <div className="rating rateit-small" />
                                                            <div className="product-price">
                                                                {" "}
                                                                <span className="price"> $450.99 </span>{" "}
                                                            </div>
                                                            {/* /.product-price */}
                                                        </div>
                                                    </div>
                                                    {/* /.col */}
                                                </div>
                                                {/* /.product-micro-row */}
                                            </div>
                                            {/* /.product-micro */}
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="item">
                                    <div className="products special-product">
                                        <div className="product">
                                            <div className="product-micro">
                                                <div className="row product-micro-row">
                                                    <div className="col col-xs-5">
                                                        <div className="product-image">
                                                            <div className="image">
                                                                {" "}
                                                                <a href="#">
                                                                    {" "}
                                                                    <img
                                                                        src="assets/images/products/p15.jpg"
                                                                        alt=""
                                                                    />{" "}
                                                                </a>{" "}
                                                            </div>
                                                            {/* /.image */}
                                                        </div>
                                                        {/* /.product-image */}
                                                    </div>
                                                    {/* /.col */}
                                                    <div className="col col-xs-7">
                                                        <div className="product-info">
                                                            <h3 className="name">
                                                                <a href="#">Floral Print Shirt</a>
                                                            </h3>
                                                            <div className="rating rateit-small" />
                                                            <div className="product-price">
                                                                {" "}
                                                                <span className="price"> $450.99 </span>{" "}
                                                            </div>
                                                            {/* /.product-price */}
                                                        </div>
                                                    </div>
                                                    {/* /.col */}
                                                </div>
                                                {/* /.product-micro-row */}
                                            </div>
                                            {/* /.product-micro */}
                                        </div>
                                        <div className="product">
                                            <div className="product-micro">
                                                <div className="row product-micro-row">
                                                    <div className="col col-xs-5">
                                                        <div className="product-image">
                                                            <div className="image">
                                                                {" "}
                                                                <a href="#">
                                                                    {" "}
                                                                    <img
                                                                        src="assets/images/products/p13.jpg"
                                                                        alt=""
                                                                    />{" "}
                                                                </a>{" "}
                                                            </div>
                                                            {/* /.image */}
                                                        </div>
                                                        {/* /.product-image */}
                                                    </div>
                                                    {/* /.col */}
                                                    <div className="col col-xs-7">
                                                        <div className="product-info">
                                                            <h3 className="name">
                                                                <a href="#">Floral Print Shirt</a>
                                                            </h3>
                                                            <div className="rating rateit-small" />
                                                            <div className="product-price">
                                                                {" "}
                                                                <span className="price"> $450.99 </span>{" "}
                                                            </div>
                                                            {/* /.product-price */}
                                                        </div>
                                                    </div>
                                                    {/* /.col */}
                                                </div>
                                                {/* /.product-micro-row */}
                                            </div>
                                            {/* /.product-micro */}
                                        </div>
                                        <div className="product">
                                            <div className="product-micro">
                                                <div className="row product-micro-row">
                                                    <div className="col col-xs-5">
                                                        <div className="product-image">
                                                            <div className="image">
                                                                {" "}
                                                                <a href="#">
                                                                    {" "}
                                                                    <img
                                                                        src="assets/images/products/p12.jpg"
                                                                        alt=""
                                                                    />{" "}
                                                                </a>{" "}
                                                            </div>
                                                            {/* /.image */}
                                                        </div>
                                                        {/* /.product-image */}
                                                    </div>
                                                    {/* /.col */}
                                                    <div className="col col-xs-7">
                                                        <div className="product-info">
                                                            <h3 className="name">
                                                                <a href="#">Floral Print Shirt</a>
                                                            </h3>
                                                            <div className="rating rateit-small" />
                                                            <div className="product-price">
                                                                {" "}
                                                                <span className="price"> $450.99 </span>{" "}
                                                            </div>
                                                            {/* /.product-price */}
                                                        </div>
                                                    </div>
                                                    {/* /.col */}
                                                </div>
                                                {/* /.product-micro-row */}
                                            </div>
                                            {/* /.product-micro */}
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="item">
                                    <div className="products special-product">
                                        <div className="product">
                                            <div className="product-micro">
                                                <div className="row product-micro-row">
                                                    <div className="col col-xs-5">
                                                        <div className="product-image">
                                                            <div className="image">
                                                                {" "}
                                                                <a href="#">
                                                                    {" "}
                                                                    <img
                                                                        src="assets/images/products/p1.jpg"
                                                                        alt=""
                                                                    />{" "}
                                                                </a>{" "}
                                                            </div>
                                                            {/* /.image */}
                                                        </div>
                                                        {/* /.product-image */}
                                                    </div>
                                                    {/* /.col */}
                                                    <div className="col col-xs-7">
                                                        <div className="product-info">
                                                            <h3 className="name">
                                                                <a href="#">Floral Print Shirt</a>
                                                            </h3>
                                                            <div className="rating rateit-small" />
                                                            <div className="product-price">
                                                                {" "}
                                                                <span className="price"> $450.99 </span>{" "}
                                                            </div>
                                                            {/* /.product-price */}
                                                        </div>
                                                    </div>
                                                    {/* /.col */}
                                                </div>
                                                {/* /.product-micro-row */}
                                            </div>
                                            {/* /.product-micro */}
                                        </div>
                                        <div className="product">
                                            <div className="product-micro">
                                                <div className="row product-micro-row">
                                                    <div className="col col-xs-5">
                                                        <div className="product-image">
                                                            <div className="image">
                                                                {" "}
                                                                <a href="#">
                                                                    {" "}
                                                                    <img
                                                                        src="assets/images/products/p3.jpg"
                                                                        alt=""
                                                                    />{" "}
                                                                </a>{" "}
                                                            </div>
                                                            {/* /.image */}
                                                        </div>
                                                        {/* /.product-image */}
                                                    </div>
                                                    {/* /.col */}
                                                    <div className="col col-xs-7">
                                                        <div className="product-info">
                                                            <h3 className="name">
                                                                <a href="#">Floral Print Shirt</a>
                                                            </h3>
                                                            <div className="rating rateit-small" />
                                                            <div className="product-price">
                                                                {" "}
                                                                <span className="price"> $450.99 </span>{" "}
                                                            </div>
                                                            {/* /.product-price */}
                                                        </div>
                                                    </div>
                                                    {/* /.col */}
                                                </div>
                                                {/* /.product-micro-row */}
                                            </div>
                                            {/* /.product-micro */}
                                        </div>
                                        <div className="product">
                                            <div className="product-micro">
                                                <div className="row product-micro-row">
                                                    <div className="col col-xs-5">
                                                        <div className="product-image">
                                                            <div className="image">
                                                                {" "}
                                                                <a href="#">
                                                                    {" "}
                                                                    <img
                                                                        src="assets/images/products/p7.jpg"
                                                                        alt=""
                                                                    />{" "}
                                                                </a>{" "}
                                                            </div>
                                                            {/* /.image */}
                                                        </div>
                                                        {/* /.product-image */}
                                                    </div>
                                                    {/* /.col */}
                                                    <div className="col col-xs-7">
                                                        <div className="product-info">
                                                            <h3 className="name">
                                                                <a href="#">Floral Print Shirt</a>
                                                            </h3>
                                                            <div className="rating rateit-small" />
                                                            <div className="product-price">
                                                                {" "}
                                                                <span className="price"> $450.99 </span>{" "}
                                                            </div>
                                                            {/* /.product-price */}
                                                        </div>
                                                    </div>
                                                    {/* /.col */}
                                                </div>
                                                {/* /.product-micro-row */}
                                            </div>
                                            {/* /.product-micro */}
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    </div>
                </div>
                {/* /.sidebar-widget-body */}
            </div>
        </div>
    )
}
