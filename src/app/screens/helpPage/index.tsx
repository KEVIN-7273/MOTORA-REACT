import React, { useEffect, useState } from "react";
import { Link, useHistory, useLocation } from "react-router-dom";
import { Box, Breadcrumbs, Container, Tab, Tabs } from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import Faq from "./Faq";
import Rules from "./Rules";
import Contact from "./Contact";
import "../../../css/help.css";
import usePageTitle from "../../hooks/usePageTitle";

const tabs = ["faq", "rules", "contact"];

export default function HelpPage() {
  usePageTitle("Help center");
  const history = useHistory();
  const { hash } = useLocation();
  const tab = hash.replace("#", "");
  const [value, setValue] = useState<string>(
    tabs.includes(tab) ? tab : "faq",
  );

  useEffect(() => {
    if (tabs.includes(tab)) setValue(tab);
  }, [tab]);

  /** HANDLERS **/
  const handleChange = (e: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
    history.replace(`/help#${newValue}`);
  };

  return (
    <div className="help-page">
      <Box className="products-banner">
        <Container>
          <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />}>
            <Link to="/">Home</Link>
            <span>Help</span>
          </Breadcrumbs>
          <Box className="page-title">Help center</Box>
          <Box className="page-subtitle">
            Answers to common questions, store rules and a direct line to our
            team.
          </Box>
        </Container>
      </Box>

      <Container className="help-container">
        <Box className="help-menu">
          <Tabs value={value} onChange={handleChange} variant="fullWidth">
            <Tab
              icon={<QuizOutlinedIcon />}
              iconPosition="start"
              label="FAQ"
              value="faq"
            />
            <Tab
              icon={<GavelOutlinedIcon />}
              iconPosition="start"
              label="Rules"
              value="rules"
            />
            <Tab
              icon={<SupportAgentOutlinedIcon />}
              iconPosition="start"
              label="Contact"
              value="contact"
            />
          </Tabs>
        </Box>

        <Box className="help-main-content">
          {value === "faq" && <Faq />}
          {value === "rules" && <Rules />}
          {value === "contact" && <Contact />}
        </Box>
      </Container>
    </div>
  );
}
