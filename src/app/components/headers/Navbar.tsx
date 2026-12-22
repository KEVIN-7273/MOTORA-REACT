import React, { useEffect, useState } from "react";
import { NavLink, useHistory } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Drawer,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LogoutIcon from "@mui/icons-material/Logout";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import Basket from "./Basket";
import NavSearch from "./NavSearch";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import useMyCar from "../../hooks/useMyCar";
import { serverApi } from "../../../lib/config";

export interface NavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  anchorEl: HTMLElement | null;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

interface NavbarOwnProps extends NavbarProps {
  transparent?: boolean;
}

export default function Navbar(props: NavbarOwnProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    setSignupOpen,
    setLoginOpen,
    anchorEl,
    handleLogoutClick,
    handleCloseLogout,
    handleLogoutRequest,
    transparent,
  } = props;
  const { authMember } = useGlobals();
  const { myCar, saveMyCar } = useMyCar();
  const history = useHistory();
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/", label: "Home", exact: true, show: true },
    { to: "/products", label: "Parts", exact: false, show: true },
    { to: "/orders", label: "Orders", exact: false, show: !!authMember },
    { to: "/member-page", label: "My Page", exact: false, show: !!authMember },
    { to: "/help", label: "Help", exact: false, show: true },
  ].filter((link) => link.show);

  const carChip = myCar && (
    <Chip
      className="my-car-chip"
      icon={<DirectionsCarOutlinedIcon />}
      label={`${myCar.vehicleModel} ${myCar.vehicleYear}`}
      onClick={() => {
        history.push(`/products?vehicleId=${myCar._id}`);
        setDrawerOpen(false);
      }}
      onDelete={() => saveMyCar(null)}
    />
  );

  const navClass = [
    "navbar",
    scrolled ? "scrolled" : "",
    transparent && !scrolled ? "transparent" : "",
  ].join(" ");

  return (
    <header className={navClass}>
      <Container>
        <Stack className="menu">
          <NavLink to="/" className="brand">
            <img src="/icons/favicon.svg" alt="MOTORA" />
            MOTORA
          </NavLink>

          <Stack className="links">
            {links.map((link) => (
              <Box className="hover-line" key={link.to}>
                <NavLink
                  to={link.to}
                  exact={link.exact}
                  activeClassName="underline"
                >
                  {link.label}
                </NavLink>
              </Box>
            ))}
          </Stack>

          <Stack className="menu-actions">
            <Box className="car-slot">{carChip}</Box>
            <NavSearch className="desktop-only" />
            <Basket
              cartItems={cartItems}
              onAdd={onAdd}
              onRemove={onRemove}
              onDelete={onDelete}
              onDeleteAll={onDeleteAll}
            />

            {!authMember ? (
              <Stack className="auth-buttons">
                <Button
                  variant="outlined"
                  className="login-button"
                  onClick={() => setLoginOpen(true)}
                >
                  Login
                </Button>
                <Button
                  variant="contained"
                  className="nav-signup-button"
                  onClick={() => setSignupOpen(true)}
                >
                  Sign up
                </Button>
              </Stack>
            ) : (
              <img
                className="user-avatar"
                src={
                  authMember.memberImage
                    ? `${serverApi}/${authMember.memberImage}`
                    : "/icons/default-user.svg"
                }
                alt="user"
                onClick={handleLogoutClick}
              />
            )}

            <IconButton
              className="burger"
              aria-label="open menu"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Stack>

          <Menu
            anchorEl={anchorEl}
            id="account-menu"
            open={Boolean(anchorEl)}
            onClose={handleCloseLogout}
            onClick={handleCloseLogout}
            PaperProps={{ className: "account-paper" }}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          >
            {authMember && (
              <Box className="account-head">
                <b>{authMember.memberNick}</b>
                <span>{authMember.memberPoints} points</span>
              </Box>
            )}
            <Divider />
            <MenuItem onClick={handleLogoutRequest}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Stack>
      </Container>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ className: "mobile-drawer" }}
      >
        <Stack className="drawer-head">
          <span className="brand">
            <img src="/icons/favicon.svg" alt="" />
            MOTORA
          </span>
          <IconButton onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Stack>
        <NavSearch onDone={() => setDrawerOpen(false)} />
        {myCar && (
          <Box className="drawer-car">
            <span>My car</span>
            {carChip}
          </Box>
        )}
        <Stack className="drawer-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              exact={link.exact}
              activeClassName="active"
              onClick={() => setDrawerOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </Stack>
        {!authMember && (
          <Stack className="drawer-auth">
            <span>New to MOTORA? Create a free account.</span>
            <Button
              variant="contained"
              className="nav-signup-button"
              onClick={() => {
                setDrawerOpen(false);
                setSignupOpen(true);
              }}
            >
              Sign up
            </Button>
            <Button
              variant="outlined"
              className="login-button"
              onClick={() => {
                setDrawerOpen(false);
                setLoginOpen(true);
              }}
            >
              Login
            </Button>
          </Stack>
        )}
      </Drawer>
    </header>
  );
}
