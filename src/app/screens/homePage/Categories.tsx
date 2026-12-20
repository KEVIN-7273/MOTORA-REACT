import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import DiscFullOutlinedIcon from "@mui/icons-material/DiscFullOutlined";
import CompressOutlinedIcon from "@mui/icons-material/CompressOutlined";
import ElectricBoltOutlinedIcon from "@mui/icons-material/ElectricBoltOutlined";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import OilBarrelOutlinedIcon from "@mui/icons-material/OilBarrelOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import ExtensionOutlinedIcon from "@mui/icons-material/ExtensionOutlined";
import { ProductCategory } from "../../../lib/enums/product.enum";

const categories = [
  { value: ProductCategory.ENGINE, name: "Engine", icon: <SettingsOutlinedIcon /> },
  { value: ProductCategory.BRAKE, name: "Brakes", icon: <DiscFullOutlinedIcon /> },
  { value: ProductCategory.SUSPENSION, name: "Suspension", icon: <CompressOutlinedIcon /> },
  { value: ProductCategory.ELECTRICAL, name: "Electrical", icon: <ElectricBoltOutlinedIcon /> },
  { value: ProductCategory.FILTER, name: "Filters", icon: <FilterAltOutlinedIcon /> },
  { value: ProductCategory.OIL_FLUID, name: "Oil & Fluids", icon: <OilBarrelOutlinedIcon /> },
  { value: ProductCategory.BODY, name: "Body", icon: <DirectionsCarOutlinedIcon /> },
  { value: ProductCategory.ACCESSORY, name: "Accessories", icon: <ExtensionOutlinedIcon /> },
];

export default function Categories() {
  return (
    <div className="categories-frame">
      <Container>
        <Box className="category-title">Shop by category</Box>
        <Stack className="categories">
          {categories.map((category) => (
            <Link
              key={category.value}
              to={`/products?category=${category.value}`}
              className="category-box"
            >
              <Box className="category-icon">{category.icon}</Box>
              <Box className="category-name">{category.name}</Box>
            </Link>
          ))}
        </Stack>
      </Container>
    </div>
  );
}
