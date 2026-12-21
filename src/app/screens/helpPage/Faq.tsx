import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Chip,
  InputAdornment,
  Stack,
  TextField,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SearchIcon from "@mui/icons-material/Search";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import { faq, faqGroups } from "../../../lib/data/faq";

export default function Faq() {
  const [search, setSearch] = useState<string>("");
  const [group, setGroup] = useState<string>("All");
  const [expanded, setExpanded] = useState<string | false>(false);

  const text = search.trim().toLowerCase();
  const list = faq.filter(
    (item) =>
      (group === "All" || item.group === group) &&
      (item.question.toLowerCase().includes(text) ||
        item.answer.toLowerCase().includes(text)),
  );

  return (
    <Stack className="faq-section">
      <Stack className="faq-toolbar">
        <TextField
          className="faq-search"
          size="small"
          placeholder="Search questions"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <Stack className="faq-groups">
          {faqGroups.map((name) => (
            <Chip
              key={name}
              label={name}
              clickable
              color={group === name ? "primary" : "default"}
              variant={group === name ? "filled" : "outlined"}
              onClick={() => setGroup(name)}
            />
          ))}
        </Stack>
      </Stack>

      {list.length ? (
        <Stack className="accordion-menu">
          <AnimatePresence initial={false}>
            {list.map((item, index) => (
              <motion.div
                key={item.question}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
              >
                <Accordion
                  disableGutters
                  expanded={expanded === item.question}
                  onChange={(e, open) => setExpanded(open ? item.question : false)}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box className="faq-question">
                      <span className="faq-group">{item.group}</span>
                      {item.question}
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>{item.answer}</AccordionDetails>
                </Accordion>
              </motion.div>
            ))}
          </AnimatePresence>
        </Stack>
      ) : (
        <Stack className="empty-state">
          <SearchOffIcon />
          <Box className="empty-title">No answers found</Box>
          <Box className="empty-text">
            Try other words or write to us on the Contact tab.
          </Box>
        </Stack>
      )}
    </Stack>
  );
}
