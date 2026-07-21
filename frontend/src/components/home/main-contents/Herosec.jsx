import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, pagination } from 'swiper/modules';

export default function Herosec() {
    return (
        <div>
            <div id="hero">
                <div id="owl-main" className="owl-carousel owl-inner-nav owl-ui-sm">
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
                            <div
                        className="item"
                        style={{ backgroundImage: "url(assets/images/sliders/01.jpg)" }}
                    >
                        <div className="container-fluid">
                            <div className="caption bg-color vertical-center text-left">
                                <div className="slider-header fadeInDown-1">Top Brands</div>
                                <div className="big-text fadeInDown-1">
                                    {" "}
                                    New Collections{" "}
                                </div>
                                <div className="excerpt fadeInDown-2 hidden-xs">
                                    {" "}
                                    <span>
                                        Lorem ipsum dolor sit amet, consectetur adipisicing
                                        elit.
                                    </span>{" "}
                                </div>
                                <div className="button-holder fadeInDown-3">
                                    {" "}
                                    <a
                                        href="index6c11.html?page=single-product"
                                        className="btn-lg btn btn-uppercase btn-primary shop-now-button"
                                    >
                                        Shop Now
                                    </a>{" "}
                                </div>
                            </div>
                            {/* /.caption */}
                        </div>
                        {/* /.container-fluid */}
                    </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div
                        className="item"
                        style={{ backgroundImage: "url(assets/images/sliders/02.jpg)" }}
                    >
                        <div className="container-fluid">
                            <div className="caption bg-color vertical-center text-left">
                                <div className="slider-header fadeInDown-1">
                                    Spring 2018
                                </div>
                                <div className="big-text fadeInDown-1"> Women Fashion </div>
                                <div className="excerpt fadeInDown-2 hidden-xs">
                                    {" "}
                                    <span>
                                        Nemo enim ipsam voluptatem quia voluptas sit aspernatur
                                        aut odit aut fugit
                                    </span>{" "}
                                </div>
                                <div className="button-holder fadeInDown-3">
                                    {" "}
                                    <a
                                        href="index6c11.html?page=single-product"
                                        className="btn-lg btn btn-uppercase btn-primary shop-now-button"
                                    >
                                        Shop Now
                                    </a>{" "}
                                </div>
                            </div>
                            {/* /.caption */}
                        </div>
                        {/* /.container-fluid */}
                    </div>
                        </SwiperSlide>
                    </Swiper>                    
                </div>
            </div>
        </div>
    )
}
