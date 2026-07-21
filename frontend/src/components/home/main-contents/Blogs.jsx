import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

import { FreeMode, Pagination } from "swiper/modules";

export default function Blogs() {
    return (
        <div>
            <section className="section latest-blog outer-bottom-vs" style={{
                marginLeft: "21%",
                paddingLeft: "23px",
                paddingBottom: "15px",
                paddingRight: "6px",
                marginRight: "1%",
            }}>
                <h3 className="section-title">Latest from Blog</h3>

                <div className="blog-slider-container outer-top-xs">
                    <Swiper
                        slidesPerView={3}
                        spaceBetween={30}
                        freeMode={true}
                        modules={[FreeMode]}
                        className="mySwiper"
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                            },
                            768: {
                                slidesPerView: 2,
                            },
                            992: {
                                slidesPerView: 3,
                            },
                        }}
                    >
                        {/* Blog 1 */}
                        <SwiperSlide>
                            <div className="item">
                                <div className="blog-post">
                                    <div className="blog-post-image">
                                        <div className="image">
                                            <a href="blog.html">
                                                <img
                                                    src="assets/images/blog-post/blog_big_01.jpg"
                                                    alt=""
                                                />
                                            </a>
                                        </div>
                                    </div>

                                    <div className="blog-post-info text-left">
                                        <h3 className="name">
                                            <a href="#">
                                                Voluptatem accusantium doloremque
                                                laudantium
                                            </a>
                                        </h3>

                                        <span className="info">
                                            By Jone Doe | 21 March 2016
                                        </span>

                                        <p className="text">
                                            Sed quia non numquam eius modi tempora
                                            incidunt ut labore et dolore magnam
                                            aliquam quaerat voluptatem.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        {/* Blog 2 */}
                        <SwiperSlide>
                            <div className="item">
                                <div className="blog-post">
                                    <div className="blog-post-image">
                                        <div className="image">
                                            <a href="blog.html">
                                                <img
                                                    src="assets/images/blog-post/blog_big_02.jpg"
                                                    alt=""
                                                />
                                            </a>
                                        </div>
                                    </div>

                                    <div className="blog-post-info text-left">
                                        <h3 className="name">
                                            <a href="#">
                                                Dolorem eum fugiat quo voluptas nulla
                                                pariatur
                                            </a>
                                        </h3>

                                        <span className="info">
                                            By Saraha Smith | 21 March 2016
                                        </span>

                                        <p className="text">
                                            Sed quia non numquam eius modi tempora
                                            incidunt ut labore et dolore magnam
                                            aliquam quaerat voluptatem.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        {/* Blog 3 */}
                        <SwiperSlide>
                            <div className="item">
                                <div className="blog-post">
                                    <div className="blog-post-image">
                                        <div className="image">
                                            <a href="blog.html">
                                                <img
                                                    src="assets/images/blog-post/blog_big_03.jpg"
                                                    alt=""
                                                />
                                            </a>
                                        </div>
                                    </div>

                                    <div className="blog-post-info text-left">
                                        <h3 className="name">
                                            <a href="#">
                                                Dolorem eum fugiat quo voluptas nulla
                                                pariatur
                                            </a>
                                        </h3>

                                        <span className="info">
                                            By Saraha Smith | 21 March 2016
                                        </span>

                                        <p className="text">
                                            Sed ut perspiciatis unde omnis iste natus
                                            error sit voluptatem accusantium.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        {/* Blog 4 */}
                        <SwiperSlide>
                            <div className="item">
                                <div className="blog-post">
                                    <div className="blog-post-image">
                                        <div className="image">
                                            <a href="blog.html">
                                                <img
                                                    src="assets/images/blog-post/blog_big_01.jpg"
                                                    alt=""
                                                />
                                            </a>
                                        </div>
                                    </div>

                                    <div className="blog-post-info text-left">
                                        <h3 className="name">
                                            <a href="#">
                                                Dolorem eum fugiat quo voluptas nulla
                                                pariatur
                                            </a>
                                        </h3>

                                        <span className="info">
                                            By Saraha Smith | 21 March 2016
                                        </span>

                                        <p className="text">
                                            Sed ut perspiciatis unde omnis iste natus
                                            error sit voluptatem accusantium.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>

                        {/* Blog 5 */}
                        <SwiperSlide>
                            <div className="item">
                                <div className="blog-post">
                                    <div className="blog-post-image">
                                        <div className="image">
                                            <a href="blog.html">
                                                <img
                                                    src="assets/images/blog-post/blog_big_02.jpg"
                                                    alt=""
                                                />
                                            </a>
                                        </div>
                                    </div>

                                    <div className="blog-post-info text-left">
                                        <h3 className="name">
                                            <a href="#">
                                                Dolorem eum fugiat quo voluptas nulla
                                                pariatur
                                            </a>
                                        </h3>

                                        <span className="info">
                                            By Saraha Smith | 21 March 2016
                                        </span>

                                        <p className="text">
                                            Sed ut perspiciatis unde omnis iste natus
                                            error sit voluptatem accusantium.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>
        </div>
    );
}