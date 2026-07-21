import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Autoplay, pagination } from 'swiper/modules';

export default function Testimonials() {
    return (
        <div>
            <div className="sidebar-widget outer-top-vs ">
                <div id="advertisement" className="advertisement">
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
                                <div className="avatar">
                                    <img
                                        src="assets/images/testimonials/member1.png"
                                        alt="Image"
                                    />
                                </div>
                                <div className="testimonials">
                                    <em>"</em> Vtae sodales aliq uam morbi non sem lacus port
                                    mollis. Nunc condime tum metus eud molest sed consectetuer.
                                    Sed quia non numquam eius modi tempora incidunt ut labore et
                                    dolore magnam aliquam quaerat.<em>"</em>
                                </div>
                                <div className="clients_author">
                                    John Doe <span>Abc Company</span>{" "}
                                </div>
                                {/* /.container-fluid */}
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
                                    Sed quia non numquam eius modi tempora incidunt ut labore et
                                    dolore magnam aliquam quaerat.<em>"</em>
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
                                    <em>"</em>Vtae sodales aliq uam morbi non sem lacus port
                                    mollis. Nunc condime tum metus eud molest sed consectetuer.
                                    Sed quia non numquam eius modi tempora incidunt ut labore et
                                    dolore magnam aliquam quaerat.<em>"</em>
                                </div>
                                <div className="clients_author">
                                    Saraha Smith <span>Datsun &amp; Co</span>{" "}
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
