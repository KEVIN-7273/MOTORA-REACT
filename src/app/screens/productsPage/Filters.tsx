import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  MenuItem,
  Slider,
  Stack,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import { ProductCategory } from "../../../lib/enums/product.enum";
import { Vehicle } from "../../../lib/types/vehicle";
import VehicleService from "../../services/VehicleService";

interface FiltersProps {
  category?: ProductCategory;
  vehicleId?: string;
  searchText: string;
  priceRange: number[];
  maxPrice: number;
  setSearchText: (text: string) => void;
  onSearch: () => void;
  onCategory: (category?: ProductCategory) => void;
  onVehicle: (vehicle?: Vehicle) => void;
  setPriceRange: (range: number[]) => void;
  onReset: () => void;
}

export default function Filters(props: FiltersProps) {
  const {
    category,
    vehicleId,
    searchText,
    priceRange,
    maxPrice,
    setSearchText,
    onSearch,
    onCategory,
    onVehicle,
    setPriceRange,
    onReset,
  } = props;
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  useEffect(() => {
    const vehicle = new VehicleService();
    vehicle
      .getVehicles()
      .then((data) => setVehicles(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <Stack className="filters">
      <Box className="filter-block">
        <Box className="filter-title">Search</Box>
        <TextField
          size="small"
          fullWidth
          className="search-input"
          placeholder="Name, brand or part number"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSearch();
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton size="small" onClick={onSearch}>
                  <SearchIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Box className="filter-block">
        <Box className="filter-title">
          <DirectionsCarOutlinedIcon fontSize="small" /> My car
        </Box>
        <TextField
          select
          size="small"
          fullWidth
          value={vehicleId ?? ""}
          onChange={(e) =>
            onVehicle(vehicles.find((ele) => ele._id === e.target.value))
          }
          SelectProps={{ displayEmpty: true }}
        >
          <MenuItem value="">All cars</MenuItem>
          {vehicles.map((vehicle) => (
            <MenuItem key={vehicle._id} value={vehicle._id}>
              {vehicle.vehicleBrand} {vehicle.vehicleModel} {vehicle.vehicleYear}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      <Box className="filter-block">
        <Box className="filter-title">Categories</Box>
        <Stack className="filter-categories">
          <button
            className={!category ? "active" : ""}
            onClick={() => onCategory(undefined)}
          >
            All parts
          </button>
          {Object.values(ProductCategory).map((ele) => (
            <button
              key={ele}
              className={category === ele ? "active" : ""}
              onClick={() => onCategory(ele)}
            >
              {ele.replace("_", " & ").toLowerCase()}
            </button>
          ))}
        </Stack>
      </Box>

      <Box className="filter-block">
        <Box className="filter-title">Price</Box>
        <Slider
          value={priceRange}
          min={0}
          max={maxPrice}
          onChange={(e, value) => setPriceRange(value as number[])}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `$${value}`}
        />
        <Stack className="price-labels">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </Stack>
      </Box>

      <Button variant="outlined" className="reset-button" onClick={onReset}>
        Reset filters
      </Button>
    </Stack>
  );
}
