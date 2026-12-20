import React from "react";
import { Link } from "react-router-dom";
import { Box, Container, IconButton, Skeleton, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ProductCard from "../productCard";
import Reveal from "../reveal";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import "swiper/css";

interface PartsSliderProps {
  id: string;
  title: string;
  subtitle: string;
  products: Product[];
  loading?: boolean;
  onAdd?: (item: CartItem) => void;
  viewAllLink?: string;
  emptyText: string;
}

export default function PartsSlider(props: PartsSliderProps) {
  const { id, title, subtitle, products, loading, onAdd, viewAllLink, emptyText } =
    props;

  return (
    <div className="parts-slider-frame">
      <Container>
        <Reveal>
          <Stack className="section-head row">
            <Box>
              <Box className="category-title">{title}</Box>
              <Box className="section-sub">{subtitle}</Box>
            </Box>
            <Stack className="slider-actions">
              {viewAllLink && (
                <Link to={viewAllLink} className="view-all">
                  View all
                </Link>
              )}
              <IconButton className={`slider-arrow ${id}-prev`}>
                <ChevronLeftIcon />
              </IconButton>
              <IconButton className={`slider-arrow ${id}-next`}>
                <ChevronRightIcon />
              </IconButton>
            </Stack>
          </Stack>
        </Reveal>

        {loading ? (
          <Stack className="cards-frame">
            {[1, 2, 3, 4].map((n) => (
              <Box key={n} className="skeleton-card">
                <Skeleton variant="rectangular" height={190} />
                <Skeleton width="50%" sx={{ mt: 2, mx: 2 }} />
                <Skeleton width="80%" sx={{ mx: 2 }} />
                <Skeleton width="35%" height={36} sx={{ mx: 2, mb: 2 }} />
              </Box>
            ))}
          </Stack>
        ) : products.length !== 0 ? (
          <Reveal delay={0.1}>
            <Swiper
              className="parts-swiper"
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={1.2}
              navigation={{ prevEl: `.${id}-prev`, nextEl: `.${id}-next` }}
              breakpoints={{
                600: { slidesPerView: 2.2 },
                900: { slidesPerView: 3 },
                1200: { slidesPerView: 4 },
              }}
            >
              {products.map((product: Product) => (
                <SwiperSlide key={product._id}>
                  <ProductCard product={product} onAdd={onAdd} />
                </SwiperSlide>
              ))}
            </Swiper>
          </Reveal>
        ) : (
          <Box className="no-data">{emptyText}</Box>
        )}
      </Container>
    </div>
  );
}
