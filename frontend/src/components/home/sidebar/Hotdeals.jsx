import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Autoplay } from 'swiper/modules';

export default function Hotdeals() {
    return (
        <div className="sidebar-widget hot-deals outer-bottom-xs">
            <h3 className="section-title">Hot deals</h3>
            <div className="owl-carousel sidebar-carousel custom-carousel owl-theme outer-top-ss">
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
                            <div className="products">
                                <div className="hot-deal-wrapper">
                                    <div className="image">
                                        <a href="#">
                                            <img src="assets/images/hot-deals/p13.jpg" alt="" />
                                            <img
                                                src="assets/images/hot-deals/p13_hover.jpg"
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
                                            <button className="btn btn-primary cart-btn" type="button">
                                                Add to cart
                                            </button>
                                        </div>
                                    </div>
                                    {/* /.action */}
                                </div>
                                {/* /.cart */}
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="item">
                            <div className="products">
                                <div className="hot-deal-wrapper">
                                    <div className="image">
                                        <a href="#">
                                            <img src="assets/images/hot-deals/p14.jpg" alt="" />
                                            <img
                                                src="assets/images/hot-deals/p14_hover.jpg"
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
                                            <button className="btn btn-primary cart-btn" type="button">
                                                Add to cart
                                            </button>
                                        </div>
                                    </div>
                                    {/* /.action */}
                                </div>
                                {/* /.cart */}
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="item">
                            <div className="products">
                                <div className="hot-deal-wrapper">
                                    <div className="image">
                                        <a href="#">
                                            <img src="assets/images/hot-deals/p15.jpg" alt="" />
                                            <img
                                                src="assets/images/hot-deals/p15_hover.jpg"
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
                                            <button className="btn btn-primary cart-btn" type="button">
                                                Add to cart
                                            </button>
                                        </div>
                                    </div>
                                    {/* /.action */}
                                </div>
                                {/* /.cart */}
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
            {/* /.sidebar-widget */}
        </div>
    )
}
