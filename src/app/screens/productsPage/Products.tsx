import React from "react";
import {
  Box,
  Button,
  Container,
  InputAdornment,
  Pagination,
  Stack,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import ProductCard from "../../components/productCard";
import { ProductCategory } from "../../../lib/enums/product.enum";
import { Product } from "../../../lib/types/product";

const parts = [
  { name: "Front brake pads", brand: "Mobis", partNumber: "58101-L1A00", price: 42, views: 120, rating: 4.8, category: "BRAKE" },
  { name: "Oil filter", brand: "Mann", partNumber: "W 811/80", price: 9, views: 98, rating: 4.6, category: "FILTER" },
  { name: "Spark plug set", brand: "NGK", partNumber: "LZKR6AI-11", price: 36, views: 87, rating: 4.7, category: "ENGINE" },
  { name: "Wiper blades", brand: "Bosch", partNumber: "AP24U", price: 18, views: 64, rating: 4.4, category: "BODY" },
  { name: "Air filter", brand: "Mobis", partNumber: "28113-L1000", price: 15, views: 12, rating: 0, category: "FILTER" },
  { name: "Shock absorber", brand: "Mando", partNumber: "54651-L1000", price: 89, views: 8, rating: 0, category: "SUSPENSION" },
];

const sorts = [
  { value: "createdAt", label: "New" },
  { value: "productPrice", label: "Price" },
  { value: "productViews", label: "Popular" },
  { value: "productRating", label: "Rating" },
];

export default function Products() {
  return (
    <div className="products">
      <Container>
        <Stack className="products-head">
          <Box>
            <Box className="page-title">Spare parts</Box>
            <Box className="page-subtitle">
              Parts for Hyundai, Kia, Genesis and KGM
            </Box>
          </Box>
          <TextField
            size="small"
            className="search-input"
            placeholder="Name, brand or part number"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Stack>

        <Stack className="my-car-bar">
          <DirectionsCarOutlinedIcon />
          <span>Showing parts for all cars.</span>
          <Button size="small">Choose my car</Button>
        </Stack>

        <Stack className="filter-bar">
          <Stack className="category-chips">
            <Button variant="contained" className="chip">
              All
            </Button>
            {Object.values(ProductCategory).map((category) => (
              <Button key={category} variant="outlined" className="chip">
                {category.replace("_", " & ")}
              </Button>
            ))}
          </Stack>
          <Stack className="sort-buttons">
            {sorts.map((sort) => (
              <Button
                key={sort.value}
                size="small"
                variant={sort.value === "createdAt" ? "contained" : "text"}
              >
                {sort.label}
              </Button>
            ))}
          </Stack>
        </Stack>

        <Stack className="cards-frame">
          {parts.map((part) => (
            <ProductCard
              key={part.partNumber}
              product={
                {
                  _id: part.partNumber,
                  productName: part.name,
                  productBrand: part.brand,
                  productPartNumber: part.partNumber,
                  productPrice: part.price,
                  productViews: part.views,
                  productRating: part.rating,
                  productCategory: part.category,
                  productImages: [],
                } as unknown as Product
              }
            />
          ))}
        </Stack>

        <Stack className="pagination-section">
          <Pagination count={3} page={1} color="primary" shape="rounded" />
        </Stack>
      </Container>
    </div>
  );
}
