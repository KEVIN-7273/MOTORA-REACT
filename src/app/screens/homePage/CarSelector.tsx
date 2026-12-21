import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import { Vehicle } from "../../../lib/types/vehicle";
import VehicleService from "../../services/VehicleService";
import useMyCar from "../../hooks/useMyCar";

export default function CarSelector() {
  const history = useHistory();
  const { saveMyCar } = useMyCar();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [brand, setBrand] = useState<string>("");
  const [model, setModel] = useState<string>("");
  const [vehicleId, setVehicleId] = useState<string>("");

  useEffect(() => {
    const vehicle = new VehicleService();
    vehicle
      .getVehicles()
      .then((data) => setVehicles(data))
      .catch((err) => console.log(err));
  }, []);

  const brands = Array.from(new Set(vehicles.map((ele) => ele.vehicleBrand)));
  const models = Array.from(
    new Set(
      vehicles
        .filter((ele) => ele.vehicleBrand === brand)
        .map((ele) => ele.vehicleModel)
    )
  );
  const years = vehicles.filter(
    (ele) => ele.vehicleBrand === brand && ele.vehicleModel === model
  );

  /** HANDLERS **/
  const brandHandler = (value: string) => {
    setBrand(value);
    setModel("");
    setVehicleId("");
  };

  const modelHandler = (value: string) => {
    setModel(value);
    setVehicleId("");
  };

  const showPartsHandler = () => {
    const myCar = vehicles.find((ele) => ele._id === vehicleId);
    if (!myCar) return;
    saveMyCar(myCar);
    history.push(`/products?vehicleId=${myCar._id}`);
  };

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
            <TextField
              select
              size="small"
              label="Brand"
              value={brand}
              onChange={(e) => brandHandler(e.target.value)}
            >
              {brands.map((ele) => (
                <MenuItem key={ele} value={ele}>
                  {ele}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              size="small"
              label="Model"
              value={model}
              disabled={!brand}
              onChange={(e) => modelHandler(e.target.value)}
            >
              {models.map((ele) => (
                <MenuItem key={ele} value={ele}>
                  {ele}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              size="small"
              label="Year"
              value={vehicleId}
              disabled={!model}
              onChange={(e) => setVehicleId(e.target.value)}
            >
              {years.map((ele) => (
                <MenuItem key={ele._id} value={ele._id}>
                  {ele.vehicleYear}
                </MenuItem>
              ))}
            </TextField>
            <Button
              variant="contained"
              className="selector-button"
              disabled={!vehicleId}
              onClick={showPartsHandler}
            >
              Show parts
            </Button>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
