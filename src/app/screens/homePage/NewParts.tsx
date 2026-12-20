import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { Box, Container, Stack } from "@mui/material";
import ProductCard from "../../components/productCard";
import { retrieveNewParts } from "./selector";
import { Product } from "../../../lib/types/product";

/** REDUX SLICE & SELECTOR **/
const newPartsRetriever = createSelector(retrieveNewParts, (newParts) => ({
  newParts,
}));

export default function NewParts() {
  const { newParts } = useSelector(newPartsRetriever);

  return (
    <div className="new-parts-frame">
      <Container>
        <Stack className="section-head">
          <Box className="category-title">New arrivals</Box>
          <Box className="section-sub">Fresh parts in our store</Box>
        </Stack>
        <Stack className="cards-frame">
          {newParts.length !== 0 ? (
            newParts.map((product: Product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <Box className="no-data">New parts are not available!</Box>
          )}
        </Stack>
      </Container>
    </div>
  );
}
