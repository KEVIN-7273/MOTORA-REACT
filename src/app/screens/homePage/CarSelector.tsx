import React from "react";
import { Box, Button, Container, MenuItem, Stack, TextField } from "@mui/material";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";

const brands = ["Hyundai", "Kia", "Genesis", "KGM"];

export default function CarSelector() {
  return (
    <div className="car-selector-frame">
      <Container>
        <Stack className="car-selector">
          <Stack className="selector-title">
            <Box className="selector-icon">
              <DirectionsCarOutlinedIcon />
            </Box>
            <Box>
              <Box className="selector-head">Find parts for your car</Box>
              <Box className="selector-sub">
                Choose brand, model and year
              </Box>
            </Box>
          </Stack>
          <Stack className="selector-inputs">
            <TextField select size="small" label="Brand" defaultValue="">
              {brands.map((brand) => (
                <MenuItem key={brand} value={brand}>
                  {brand}
                </MenuItem>
              ))}
            </TextField>
            <TextField select size="small" label="Model" defaultValue="" disabled>
              <MenuItem value="">-</MenuItem>
            </TextField>
            <TextField select size="small" label="Year" defaultValue="" disabled>
              <MenuItem value="">-</MenuItem>
            </TextField>
            <Button variant="contained" className="selector-button">
              Show parts
            </Button>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
