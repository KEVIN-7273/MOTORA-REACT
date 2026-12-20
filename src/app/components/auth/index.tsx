import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  IconButton,
  InputAdornment,
  Stack,
  Tab,
  Tabs,
  TextField,
} from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import CloseIcon from "@mui/icons-material/Close";
import { Messages } from "../../../lib/config";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/auth.css";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const { setAuthMember } = useGlobals();

  useEffect(() => {
    if (signupOpen) setMode("signup");
    if (loginOpen) setMode("login");
  }, [signupOpen, loginOpen]);

  /** HANDLERS **/
  const closeHandler = () => {
    handleSignupClose();
    handleLoginClose();
  };

  const clearInputs = () => {
    setMemberNick("");
    setMemberPhone("");
    setMemberPassword("");
  };

  const handlePasswordKeyDown = (e: T) => {
    if (e.key === "Enter") submitHandler().then();
  };

  const handleSignupRequest = async () => {
    const isFulfill =
      memberNick !== "" && memberPhone !== "" && memberPassword !== "";
    if (!isFulfill) throw new Error(Messages.error3);

    const signupInput: MemberInput = {
      memberNick: memberNick,
      memberPhone: memberPhone,
      memberPassword: memberPassword,
    };
    const member = new MemberService();
    return member.signup(signupInput);
  };

  const handleLoginRequest = async () => {
    const isFulfill = memberNick !== "" && memberPassword !== "";
    if (!isFulfill) throw new Error(Messages.error3);

    const loginInput: LoginInput = {
      memberNick: memberNick,
      memberPassword: memberPassword,
    };
    const member = new MemberService();
    return member.login(loginInput);
  };

  const submitHandler = async () => {
    try {
      const result =
        mode === "signup"
          ? await handleSignupRequest()
          : await handleLoginRequest();
      setAuthMember(result);
      clearInputs();
      closeHandler();
      sweetTopSmallSuccessAlert(`Welcome, ${result.memberNick}!`, 1500);
    } catch (err) {
      console.log(err);
      closeHandler();
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Dialog
      open={signupOpen || loginOpen}
      onClose={closeHandler}
      maxWidth="md"
      PaperProps={{ className: "auth-paper" }}
    >
      <Box
        className="auth-side"
        style={{ backgroundImage: "url(/img/cars/sportage.jpg)" }}
      >
        <Box className="auth-side-text">
          <b>MOTORA</b>
          <span>
            {mode === "signup"
              ? "Join us and find parts for your Korean car in minutes."
              : "Welcome back! Your cart is waiting for you."}
          </span>
        </Box>
      </Box>

      <Stack className="auth-form">
        <IconButton className="auth-close" onClick={closeHandler}>
          <CloseIcon />
        </IconButton>
        <Box className="auth-title">
          {mode === "signup" ? "Create account" : "Login"}
        </Box>
        <Tabs
          value={mode}
          onChange={(e, value) => setMode(value)}
          className="auth-tabs"
          variant="fullWidth"
        >
          <Tab label="Login" value="login" />
          <Tab label="Sign up" value="signup" />
        </Tabs>

        <TextField
          size="small"
          label="Username"
          value={memberNick}
          onChange={(e) => setMemberNick(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonOutlineIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
        {mode === "signup" && (
          <TextField
            size="small"
            label="Phone number"
            value={memberPhone}
            onChange={(e) => setMemberPhone(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneOutlinedIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
        )}
        <TextField
          size="small"
          label="Password"
          type={showPassword ? "text" : "password"}
          value={memberPassword}
          onChange={(e) => setMemberPassword(e.target.value)}
          onKeyDown={handlePasswordKeyDown}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockOutlinedIcon fontSize="small" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <VisibilityOffOutlinedIcon fontSize="small" />
                  ) : (
                    <VisibilityOutlinedIcon fontSize="small" />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Button
          variant="contained"
          className="auth-button"
          startIcon={<LoginIcon />}
          onClick={submitHandler}
        >
          {mode === "signup" ? "Sign up" : "Login"}
        </Button>
        <Box className="auth-switch">
          {mode === "signup" ? "Already have an account?" : "New to MOTORA?"}{" "}
          <button
            onClick={() => setMode(mode === "signup" ? "login" : "signup")}
          >
            {mode === "signup" ? "Login" : "Create account"}
          </button>
        </Box>
      </Stack>
    </Dialog>
  );
}
