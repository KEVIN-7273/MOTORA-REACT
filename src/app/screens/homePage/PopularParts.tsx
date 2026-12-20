import React from "react";
import { Box, Container, Stack } from "@mui/material";
import ProductCard from "../../components/productCard";

const popularParts = [
  { name: "Front brake pads", brand: "Mobis", partNumber: "58101-L1A00", price: 42, views: 120, rating: 4.8, category: "BRAKE" },
  { name: "Oil filter", brand: "Mann", partNumber: "W 811/80", price: 9, views: 98, rating: 4.6, category: "FILTER" },
  { name: "Spark plug set", brand: "NGK", partNumber: "LZKR6AI-11", price: 36, views: 87, rating: 4.7, category: "ENGINE" },
  { name: "Wiper blades", brand: "Bosch", partNumber: "AP24U", price: 18, views: 64, rating: 4.4, category: "BODY" },
];

export default function PopularParts() {
  return (
    <div className="popular-parts-frame">
      <Container>
        <Stack className="section-head">
          <Box className="category-title">Popular parts</Box>
          <Box className="section-sub">Most viewed by our customers</Box>
        </Stack>
        <Stack className="cards-frame">
          {popularParts.map((part) => (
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
