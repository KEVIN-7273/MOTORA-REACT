import React from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  Stack,
  Tab,
  Tabs,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import "../../../css/help.css";

export default function HelpPage() {
  const [value, setValue] = React.useState("1");

  /** HANDLERS **/
  const handleChange = (e: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <div className="help-page">
      <Container className="help-container">
        <Box className="page-title">Help center</Box>
        <Box className="help-menu">
          <Tabs value={value} onChange={handleChange}>
            <Tab label="Terms" value="1" />
            <Tab label="FAQ" value="2" />
            <Tab label="Contact" value="3" />
          </Tabs>
        </Box>

        <Stack className="help-main-content">
          {value === "1" && (
            <Box className="rules-frame">
              {terms.map((term, index) => (
                <p key={index}>
                  <span>{index + 1}</span>
                  {term.text}
                </p>
              ))}
            </Box>
          )}

          {value === "2" && (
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
          )}

          {value === "3" && (
            <Stack className="admin-letter-box">
              <Box className="admin-letter-title">Contact us</Box>
              <p>Send a message and we will answer by email.</p>
              <form className="admin-letter-frame">
                <label>Your name</label>
                <input type="text" placeholder="Type your name here" />
                <label>Your email</label>
                <input type="email" placeholder="Type your email here" />
                <label>Message</label>
                <textarea placeholder="Your message" />
                <Box className="admin-letter-button">
                  <Button variant="contained">Send</Button>
                </Box>
              </form>
            </Stack>
          )}
        </Stack>
      </Container>
    </div>
  );
}
