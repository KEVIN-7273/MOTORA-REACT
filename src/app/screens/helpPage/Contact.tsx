import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  MenuItem,
  Snackbar,
  Stack,
  TextField,
} from "@mui/material";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { useGlobals } from "../../hooks/useGlobals";

const topics = ["Find a part", "My order", "Delivery", "Return", "Other"];

interface LetterInput {
  name: string;
  phone: string;
  topic: string;
  message: string;
}

export default function Contact() {
  const { authMember } = useGlobals();
  const [letter, setLetter] = useState<LetterInput>({
    name: authMember?.memberNick ?? "",
    phone: authMember?.memberPhone ?? "",
    topic: topics[0],
    message: "",
  });
  const [touched, setTouched] = useState<boolean>(false);
  const [sent, setSent] = useState<boolean>(false);

  const errors = {
    name: letter.name.trim() === "",
    phone: !/^[+\d][\d\s-]{6,}$/.test(letter.phone.trim()),
    message: letter.message.trim().length < 10,
  };
  const hasError = errors.name || errors.phone || errors.message;

  /** HANDLERS **/
  const changeHandler =
    (key: keyof LetterInput) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setLetter({ ...letter, [key]: e.target.value });
    };

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (hasError) return;
    setSent(true);
    setTouched(false);
    setLetter({ ...letter, message: "" });
  };

  return (
    <Stack className="contact-card">
      <Box className="contact-title">Send us a message</Box>
      <p className="contact-text">
        Tell us your car model and the part you need. We will call you back.
      </p>
      <form className="contact-form" onSubmit={submitHandler} noValidate>
        <Box className="contact-row">
          <TextField
            label="Your name"
            value={letter.name}
            onChange={changeHandler("name")}
            error={touched && errors.name}
            helperText={touched && errors.name ? "Please enter your name" : " "}
          />
          <TextField
            label="Phone"
            value={letter.phone}
            onChange={changeHandler("phone")}
            error={touched && errors.phone}
            helperText={
              touched && errors.phone ? "Please enter a valid phone" : " "
            }
          />
        </Box>
        <TextField
          select
          label="Topic"
          value={letter.topic}
          onChange={changeHandler("topic")}
          helperText=" "
        >
          {topics.map((topic) => (
            <MenuItem key={topic} value={topic}>
              {topic}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Message"
          multiline
          minRows={4}
          value={letter.message}
          onChange={changeHandler("message")}
          error={touched && errors.message}
          helperText={
            touched && errors.message
              ? "Message must be at least 10 letters"
              : `${letter.message.length} / 500`
          }
          inputProps={{ maxLength: 500 }}
        />
        <Box className="contact-actions">
          <Button
            type="submit"
            variant="contained"
            endIcon={<SendOutlinedIcon />}
          >
            Send message
          </Button>
        </Box>
      </form>

      <Snackbar
        open={sent}
        autoHideDuration={3000}
        onClose={() => setSent(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setSent(false)}
          sx={{ borderRadius: "12px" }}
        >
          Thank you! We will contact you soon.
        </Alert>
      </Snackbar>
    </Stack>
  );
}
