import React from "react";
import { Box, Container, Stack } from "@mui/material";
import ProductCard from "../../components/productCard";

const newParts = [
  { name: "Air filter", brand: "Mobis", partNumber: "28113-L1000", price: 15, views: 12, rating: 0, category: "FILTER" },
  { name: "Shock absorber", brand: "Mando", partNumber: "54651-L1000", price: 89, views: 8, rating: 0, category: "SUSPENSION" },
  { name: "Engine oil 5W-30", brand: "Kixx", partNumber: "G1-4L", price: 32, views: 5, rating: 0, category: "OIL_FLUID" },
  { name: "Headlight bulb H7", brand: "Philips", partNumber: "12972PR", price: 14, views: 3, rating: 0, category: "ELECTRICAL" },
];

export default function NewParts() {
  return (
    <div className="new-parts-frame">
      <Container>
        <Stack className="section-head">
          <Box className="category-title">New arrivals</Box>
          <Box className="section-sub">Fresh parts in our store</Box>
        </Stack>
        <Stack className="cards-frame">
          {newParts.map((part) => (
            <ProductCard
              key={part.partNumber}
              {...part}
              image="/img/part-placeholder.svg"
            />
          ))}
        </Stack>
      </Container>
    </div>
  );
}
