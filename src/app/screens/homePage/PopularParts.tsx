import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { Box, Container, Stack } from "@mui/material";
import ProductCard from "../../components/productCard";
import { retrievePopularParts } from "./selector";
import { Product } from "../../../lib/types/product";

/** REDUX SLICE & SELECTOR **/
const popularPartsRetriever = createSelector(
  retrievePopularParts,
  (popularParts) => ({ popularParts })
);

export default function PopularParts() {
  const { popularParts } = useSelector(popularPartsRetriever);

  return (
    <div className="popular-parts-frame">
      <Container>
        <Stack className="section-head">
          <Box className="category-title">Popular parts</Box>
          <Box className="section-sub">Most viewed by our customers</Box>
        </Stack>
        <Stack className="cards-frame">
          {popularParts.length !== 0 ? (
            popularParts.map((product: Product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <Box className="no-data">Popular parts are not available!</Box>
          )}
        </Stack>
      </Container>
    </div>
  );
}
