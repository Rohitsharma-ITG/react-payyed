import React from "react";
import { FaCirclePlay } from "react-icons/fa6";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
const BannerSlider = () => {
  return (
    <>
      <div className="banner-slider">
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 2500,        
          disableOnInteraction: false,  
        }}
        navigation={true}
        modules={[Pagination, Navigation ,Autoplay]} 
        className="mySwiper"
      >
        <SwiperSlide> <section className="slide first-slide">
          <main>
            <div className="inner-banner">
              <div className="inner-content">
                <h2 className="center">
                Send & Receive Money
                </h2>
                <p  className="center">Quickly and easily send, receive and request money online with Payyed.<br/>
                Over 180 countries and 120 currencies supported.</p>
               <div className="banner-btns center">
               <button className="primary-btn banner-btn">
                Open a Free Account
                </button>
               <div className="video-btn">
               <a href="#">
                  <span class="play-icon">
                  <FaCirclePlay/>
                  </span>
                 See How It works
                </a>
               </div>
               </div>
              </div>
            </div>
          </main>
        </section>
      </SwiperSlide>
        <SwiperSlide>  
              <section className="slide second-slide">
          <main>
            <div className="inner-banner">
              <div className="inner-content">
                <h2>
                Trusted by more than 50,000 businesses worldwide.
                </h2>
                <p>
                Over 180 countries and 120 currencies supported.</p>
               <div className="banner-btns center">
               <button className="primary-btn banner-btn">  
                Get started for free
                </button>
               <div className="video-sec-btn">
               <a href="#">
                  <span class="play-icon">
                  <FaCirclePlay/>
                  </span>
                 Watch Demo
                </a>
               </div>
               </div>
              </div>
            </div>
          </main>
        </section>
        </SwiperSlide>
       
      </Swiper>
      </div>

    
    </>
  );
};

export default BannerSlider;
