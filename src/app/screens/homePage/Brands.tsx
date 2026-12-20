import React from "react";
import { Box } from "@mui/material";

const brands = [
  "Hyundai",
  "Kia",
  "Genesis",
  "KGM",
  "Chevrolet Korea",
  "Renault Korea",
  "Mobis",
  "Mando",
  "Bosch",
  "NGK",
];

export default function Brands() {
  return (
    <div className="brands-frame">
      <Box className="brands-track">
        {[...brands, ...brands].map((brand, index) => (
          <span key={index} className="brand-item">
            {brand}
          </span>
        ))}
      </Box>
    </div>
  );
}
