import React from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import Basket from "./Basket";
import { CartItem } from "../../../lib/types/search";

interface HomeNavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function HomeNavbar(props: HomeNavbarProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props;
  const authMember = null;

  return (
    <div className="home-navbar">
      <Container className="navbar-container">
        <Stack className="menu">
          <NavLink to="/" className="brand">
            <img src="/icons/favicon.svg" alt="MOTORA" />
            MOTORA
          </NavLink>

          <Stack className="links">
            <Box className="hover-line">
              <NavLink to="/" exact activeClassName="underline">
                Home
              </NavLink>
            </Box>
            <Box className="hover-line">
              <NavLink to="/products" activeClassName="underline">
                Parts
              </NavLink>
            </Box>
            {authMember ? (
              <Box className="hover-line">
                <NavLink to="/orders" activeClassName="underline">
                  Orders
                </NavLink>
              </Box>
            ) : null}
            {authMember ? (
              <Box className="hover-line">
                <NavLink to="/member-page" activeClassName="underline">
                  My Page
                </NavLink>
              </Box>
            ) : null}
            <Box className="hover-line">
              <NavLink to="/help" activeClassName="underline">
                Help
              </NavLink>
            </Box>

            <Basket
              cartItems={cartItems}
              onAdd={onAdd}
              onRemove={onRemove}
              onDelete={onDelete}
              onDeleteAll={onDeleteAll}
            />

            {!authMember ? (
              <Button variant="contained" className="login-button">
                Login
              </Button>
            ) : (
              <img className="user-avatar" src="/icons/default-user.svg" alt="" />
            )}
          </Stack>
        </Stack>

        <Stack className="header-frame">
          <Stack className="detail">
            <Box className="head-badge">Hyundai · Kia · Genesis · KGM</Box>
            <Box className="head-main-txt">
              Spare parts for your <span>Korean car</span>
            </Box>
            <Box className="head-txt">
              Engine, brakes, filters and more. Choose your car and see only
              the parts that fit.
            </Box>
            <Stack className="head-buttons">
              <NavLink to="/products">
                <Button variant="contained" size="large">
                  Shop parts
                </Button>
              </NavLink>
              {!authMember ? (
                <Button variant="outlined" size="large" className="signup-button">
                  Sign up
                </Button>
              ) : null}
            </Stack>
          </Stack>
          <Box className="logo-frame">
            <img src="/img/hero-car.svg" alt="Korean car" />
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
