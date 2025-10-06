import React from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';
import { FaChevronRight, FaQuoteLeft } from "react-icons/fa";


const AboutSLider = () => {
  return (
    <>
      <section className="section aboutsection">
        <main>
          <div className="aboutslider-wrapper">
            <div className="rich-text">
              <h2 className="center">What people are saying about Payyed</h2>
              <p className="center">
              A payments experience people love to talk about
              </p>
            </div>
        <div className="about-slider">
        <Swiper
  slidesPerView={1}  // Default slide view
  spaceBetween={30}  // Default space between slides
  loop={true}
  pagination={{
    clickable: true,
  }}
  navigation={true}
  modules={[Pagination, Navigation]}
  className="mySwiper"
  breakpoints={{
    0: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
   
  }}
>
        
        <SwiperSlide> 
        <div class="about-item">
            <div class="testimonial">
               <FaQuoteLeft />
			  <p>“It's a real good idea to manage your money by payyed. The rates are fair and you can carry out the transactions without worrying!”</p>
              <strong>Chris Tom</strong> <span>User from UK</span>
            </div>
          </div>
      </SwiperSlide>
        <SwiperSlide>  
        <div class="about-item">
            <div class="testimonial">
               <FaQuoteLeft />
			  <p>“Easy to use, reasonably priced simply dummy text of the printing and typesetting industry. Quidam lisque persius interesset his et, in quot quidam possim iriure.”</p>
              <strong>Jay Shah</strong> <span>Founder at Icomatic Pvt Ltd</span>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>  
        <div class="about-item">
            <div class="testimonial">
               <FaQuoteLeft />
			  <p>“I have used them twice now. Good rates, very efficient service and it denies high street banks an undeserved windfall. Excellent.”</p>
              <strong>Chris Tom</strong> <span>User from UK</span>
            </div>
          </div>
        </SwiperSlide>
       
      </Swiper>
        </div>
         <div className="anchor center">
              <a href="#">See more people review <FaChevronRight /></a>
              </div>
          </div>
        </main>
      </section>
    </>
  );
};

export default AboutSLider;
