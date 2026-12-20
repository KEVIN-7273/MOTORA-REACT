import React from "react";
import { Box, IconButton, Stack } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

interface ProductCardProps {
  name: string;
  brand: string;
  partNumber: string;
  price: number;
  image: string;
  views: number;
  rating: number;
  category: string;
}

export default function ProductCard(props: ProductCardProps) {
  const { name, brand, partNumber, price, image, views, rating, category } =
    props;

  return (
    <Stack className="product-card">
      <Box className="card-image">
        <img src={image} alt={name} />
        <span className="card-category">{category}</span>
      </Box>
      <Stack className="card-body">
        <Box className="card-name">{name}</Box>
        <Box className="card-sub">
          {brand} · {partNumber}
        </Box>
        <Stack className="card-meta">
          <span>
            <StarRoundedIcon className="star" /> {rating.toFixed(1)}
          </span>
          <span>
            <VisibilityOutlinedIcon /> {views}
          </span>
        </Stack>
        <Stack className="card-bottom">
          <Box className="card-price">${price}</Box>
          <IconButton className="card-cart" aria-label="add to cart">
            <ShoppingCartOutlinedIcon />
          </IconButton>
        </Stack>
      </Stack>
    </Stack>
  );
}
