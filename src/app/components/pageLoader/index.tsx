import React from "react";
import { Box, CircularProgress, LinearProgress, Stack } from "@mui/material";

export default function PageLoader() {
  return (
    <Box className="page-loader">
      <LinearProgress className="page-loader-line" />
      <Stack className="page-loader-box">
        <CircularProgress size={34} thickness={4} />
        <span>Loading...</span>
      </Stack>
    </Box>
  );
}
