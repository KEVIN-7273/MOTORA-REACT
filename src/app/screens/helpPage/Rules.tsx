import React from "react";
import { Box } from "@mui/material";
import { terms } from "../../../lib/data/terms";

export default function Rules() {
  return (
    <Box className="rules-frame">
      {terms.map((term, index) => (
        <p key={index}>
          <span>{index + 1}</span>
          {term.text}
        </p>
      ))}
    </Box>
  );
}
