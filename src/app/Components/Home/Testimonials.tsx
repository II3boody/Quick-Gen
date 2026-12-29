'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { testimonials } from '@/data/home';
import { useI18n } from '@/context/Locale/LocaleProvider';

export default function Testimonials() {
  const { t: translate } = useI18n();
  return (
    <Swiper className="testimonialsSwiper" modules={[Autoplay, Pagination]} spaceBetween={20} slidesPerView={1} loop
      autoplay={{ delay: 2500 }} pagination={{ clickable: true }}
      breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}>
      {testimonials.map((t) => (
        <SwiperSlide key={t.name}>
          <div className="card p-4 text-white rad-16 h-100 d-flex flex-column justify-content-between">
            <div>
              <div className="stars mb-3">
                {Array.from({ length: t.stars }, (_, i) => <i key={i} className="fa-solid fa-star text-warning" />)}
              </div>
              <p className="comment mb-4 fs-5" style={{ lineHeight: 1.8 }}>&quot;{translate(t.comment)}&quot;</p>
            </div>
            <div className="user-info d-flex align-items-center gap-3">
              <img src={t.image} alt={t.name} className="rounded-circle" style={{ width: 50, height: 50, objectFit: 'cover' }} />
              <div className="text-start">
                <h6 className="m-0 fw-bold">{translate(t.name)}</h6>
                <small className="text-secondary">{translate(t.job)}</small>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
