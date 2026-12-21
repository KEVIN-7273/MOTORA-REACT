import React from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Stack,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { faq } from "../../../lib/data/faq";

export default function Faq() {
  return (
    <Stack className="accordion-menu">
      {faq.map((item, index) => (
        <Accordion key={index} disableGutters>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            {item.question}
          </AccordionSummary>
          <AccordionDetails>{item.answer}</AccordionDetails>
        </Accordion>
      ))}
    </Stack>
  );
}
