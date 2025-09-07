import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { motion } from 'framer-motion'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import hero1 from '../assets/hero1.jpg'
import hero2 from '../assets/hero2.jpg'
import hero3 from '../assets/hero3.jpg'  // Add this image in assets folder

export default function HeroSlider() {
  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      spaceBetween={30}
      centeredSlides
      autoplay={{ delay: 7000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      navigation
      className="heroSwiper"
    >
      {[{
        id: 1,
        title: "Leo Club of Roaring Stars",
        subtitle: "Roaring for Change - Shining with Purpose",
        img: hero1,
        ctaText: "Join Us"
      },
      {
        id: 2,
        title: "Empowering Youth Worldwide",
        subtitle: "Together We Serve and Lead",
        img: hero2,
        ctaText: "Learn More"
      },
      {
        id: 3,
        title: "Community Impact Projects",
        subtitle: "Make a Difference with Us",
        img: hero3,
        ctaText: "Get Involved"
      }].map(({ id, title, subtitle, img, ctaText }) => (
        <SwiperSlide key={id}>
          <div className="slide-content" style={{ backgroundImage: `url(${img})` }}>
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              {subtitle}
            </motion.p>
            <motion.button
              className="cta-button"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => alert(`You clicked: ${ctaText}`)}
            >
              {ctaText}
            </motion.button>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
