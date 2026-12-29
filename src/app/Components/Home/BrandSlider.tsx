'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

export default function BrandSlider() {
  return (
    <Swiper className="mySwiper" modules={[Autoplay]} slidesPerView={2} loop
      autoplay={{ delay: 2500, disableOnInteraction: false }}
      breakpoints={{ 768: { slidesPerView: 4 }, 1024: { slidesPerView: 6 } }}>
      {Array.from({ length: 8 }, (_, i) => (
        <SwiperSlide key={i}><img src={`/assets/imgs/Logo${i + 1}.png`} alt="advert" /></SwiperSlide>
      ))}
    </Swiper>
  );
}
