import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs, FreeMode } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import 'swiper/css/free-mode';

import img1 from "../assets/iphone.png";
import './HomeSlider.css';

export default function HomeSlider() {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const images = [img1, img1, img1, img1, img1, img1];

  return (
    <div className="slider-main-wrapper">
      {/* ASOSIY KATTA RASM */}
      <Swiper
        style={{
          '--swiper-navigation-color': '#fff',
          '--swiper-pagination-color': '#fff',
        }}
        spaceBetween={10}
        navigation={true}
        thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
        modules={[FreeMode, Navigation, Thumbs]}
        className="main-big-display"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt="large view" className="large-img" />
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}