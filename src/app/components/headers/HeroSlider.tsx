import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Box, Button, Container, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { AnimatePresence, motion } from "framer-motion";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    image: "/img/cars/sonata.jpg",
    badge: "Hyundai · Kia · Genesis · KGM",
    title: "Spare parts for your",
    accent: "Korean car",
    text: "Engine, brakes, filters and more. Choose your car and see only the parts that fit.",
    link: "/products",
    button: "Shop parts",
    credit: "Hyundai Sonata · Photo: Benespit, CC BY-SA 4.0",
  },
  {
    image: "/img/cars/sportage.jpg",
    badge: "SUV season",
    title: "Suspension and brakes",
    accent: "for SUVs",
    text: "Shock absorbers, brake discs and pads for Tucson, Sportage and Torres.",
    link: "/products?category=SUSPENSION",
    button: "See suspension",
    credit: "Kia Sportage · Photo: MercurySable99, CC BY-SA 4.0",
  },
  {
    image: "/img/cars/genesis-g80.jpg",
    badge: "Free delivery from $100",
    title: "Service kit for",
    accent: "every 10,000 km",
    text: "Oil filter, air filter and spark plugs in one order. Delivery is free from $100.",
    link: "/products?category=FILTER",
    button: "Shop filters",
    credit: "Genesis G80 · Photo: Mr.choppers, CC BY-SA 3.0",
  },
];

interface HeroSliderProps {
  onSignup: () => void;
  showSignup: boolean;
}

export default function HeroSlider(props: HeroSliderProps) {
  const { onSignup, showSignup } = props;
  const [active, setActive] = useState<number>(0);

  return (
    <section className="hero">
      <Swiper
        className="hero-swiper"
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        loop
        speed={900}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.image}>
            <Box
              className="hero-slide"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <span className="hero-credit">{slide.credit}</span>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      <Container className="hero-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="hero-text"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5 }}
          >
            <Box className="head-badge">{slides[active].badge}</Box>
            <Box className="head-main-txt">
              {slides[active].title} <span>{slides[active].accent}</span>
            </Box>
            <Box className="head-txt">{slides[active].text}</Box>
            <Stack className="head-buttons">
              <NavLink to={slides[active].link}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                >
                  {slides[active].button}
                </Button>
              </NavLink>
              {showSignup && (
                <Button
                  variant="outlined"
                  size="large"
                  className="signup-button"
                  onClick={onSignup}
                >
                  Sign up
                </Button>
              )}
            </Stack>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
