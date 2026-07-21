import React from 'react'
import Header from '../Header'
import Footer from '../Footer'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Homedetails from './Homedetails';
import Infobox from './Infobox.jsx';
import Sidebar from './sidebar/Sidebar.jsx';
import Brandcarousel from './Brandcarousel.jsx';
import Maincontents from './main-contents/Maincontents.jsx';

export default function Home() {
    return (
        <div>
            <Header />  
            <Sidebar/>      
            <Maincontents/>
            {/* <Brandcarousel/>     */}
            <Infobox />
            <Footer />
        </div>
    )
}