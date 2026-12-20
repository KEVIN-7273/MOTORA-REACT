import React, { useState } from "react";
import { Badge, Box, Button, IconButton, Menu, Stack } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

export default function Basket() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  /** HANDLERS **/
  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box className="hover-line">
      <IconButton
        aria-label="cart"
        aria-controls={open ? "basket-menu" : undefined}
        aria-haspopup="true"
        onClick={handleClick}
      >
        <Badge badgeContent={0} color="primary">
          <ShoppingCartOutlinedIcon className="cart-icon" />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        id="basket-menu"
        open={open}
        onClose={handleClose}
        PaperProps={{ className: "basket-paper" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Stack className="basket-frame">
          <Box className="basket-title">Cart is empty!</Box>
          <Box className="basket-bottom">
            <span className="price">Total: $0</span>
            <Button variant="contained" disabled>
              Order
            </Button>
          </Box>
        </Stack>
      </Menu>
    </Box>
  );
}
