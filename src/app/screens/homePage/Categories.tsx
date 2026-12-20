import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import DiscFullOutlinedIcon from "@mui/icons-material/DiscFullOutlined";
import CompressOutlinedIcon from "@mui/icons-material/CompressOutlined";
import ElectricBoltOutlinedIcon from "@mui/icons-material/ElectricBoltOutlined";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import OilBarrelOutlinedIcon from "@mui/icons-material/OilBarrelOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import ExtensionOutlinedIcon from "@mui/icons-material/ExtensionOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Reveal from "../../components/reveal";
import { ProductCategory } from "../../../lib/enums/product.enum";

const categories = [
  { value: ProductCategory.ENGINE, name: "Engine", text: "Plugs, belts, sensors", icon: <SettingsOutlinedIcon /> },
  { value: ProductCategory.BRAKE, name: "Brakes", text: "Discs, pads, calipers", icon: <DiscFullOutlinedIcon /> },
  { value: ProductCategory.SUSPENSION, name: "Suspension", text: "Shocks, arms, links", icon: <CompressOutlinedIcon /> },
  { value: ProductCategory.ELECTRICAL, name: "Electrical", text: "Lamps, alternators", icon: <ElectricBoltOutlinedIcon /> },
  { value: ProductCategory.FILTER, name: "Filters", text: "Oil, air, cabin", icon: <FilterAltOutlinedIcon /> },
  { value: ProductCategory.OIL_FLUID, name: "Oil & Fluids", text: "Engine oil, coolant", icon: <OilBarrelOutlinedIcon /> },
  { value: ProductCategory.BODY, name: "Body", text: "Wipers, mirrors", icon: <DirectionsCarOutlinedIcon /> },
  { value: ProductCategory.ACCESSORY, name: "Accessories", text: "Mats, covers, tools", icon: <ExtensionOutlinedIcon /> },
];

export default function Categories() {
  return (
    <div className="categories-frame">
      <Container>
        <Reveal>
          <Stack className="section-head">
            <Box className="category-title">Shop by category</Box>
            <Box className="section-sub">Everything your car needs in 8 groups</Box>
          </Stack>
        </Reveal>
        <Stack className="categories">
          {categories.map((category, index) => (
            <motion.div
              key={category.value}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                to={`/products?category=${category.value}`}
                className="category-box"
              >
                <Box className="category-icon">{category.icon}</Box>
                <Box className="category-info">
                  <Box className="category-name">{category.name}</Box>
                  <Box className="category-text">{category.text}</Box>
                </Box>
                <ArrowForwardIcon className="category-arrow" />
              </Link>
            </motion.div>
          ))}
        </Stack>
      </Container>
    </div>
  );
}
