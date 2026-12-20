import React, { useState } from "react";
import { Badge, Box, Button, IconButton, Menu, Stack } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CloseIcon from "@mui/icons-material/Close";
import { CartItem } from "../../../lib/types/search";
import { Messages, serverApi } from "../../../lib/config";
import { useHistory } from "react-router-dom";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";

interface BasketProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function Basket(props: BasketProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const history = useHistory();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const itemsPrice: number = cartItems.reduce(
    (a: number, c: CartItem) => a + c.quantity * c.price,
    0
  );
  const deliveryPrice: number = itemsPrice < 100 ? 5 : 0;
  const totalPrice: number = itemsPrice + deliveryPrice;
  const count: number = cartItems.reduce((a, c) => a + c.quantity, 0);

  /** HANDLERS **/
  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const proceedOrderHandler = async () => {
    try {
      handleClose();
      if (!authMember) throw new Error(Messages.error2);

      const order = new OrderService();
      await order.createOrder(cartItems);

      onDeleteAll();
      setOrderBuilder(new Date());
      history.push("/orders");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Box className="hover-line">
      <IconButton
        aria-label="cart"
        aria-controls={open ? "basket-menu" : undefined}
        aria-haspopup="true"
        onClick={handleClick}
      >
        <Badge badgeContent={count} color="primary">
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
          <Box className="basket-top">
            {cartItems.length === 0 ? (
              <Box className="basket-title">Cart is empty!</Box>
            ) : (
              <Stack className="basket-head">
                <Box className="basket-title">Cart products</Box>
                <IconButton size="small" onClick={() => onDeleteAll()}>
                  <DeleteOutlineIcon />
                </IconButton>
              </Stack>
            )}
          </Box>

          <Box className="orders-main-wrapper">
            {cartItems.map((item: CartItem) => {
              const imagePath = item.image
                ? `${serverApi}/${item.image}`
                : "/img/part-placeholder.svg";
              return (
                <Box className="basket-info-box" key={item._id}>
                  <img src={imagePath} className="product-img" alt="" />
                  <Box className="basket-item">
                    <span className="product-name">{item.name}</span>
                    <p className="product-price">
                      ${item.price} x {item.quantity}
                    </p>
                  </Box>
                  <Stack className="col-2">
                    <button className="remove" onClick={() => onRemove(item)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button className="add" onClick={() => onAdd({ ...item, quantity: 1 })}>
                      +
                    </button>
                  </Stack>
                  <IconButton
                    size="small"
                    className="cancel-btn"
                    onClick={() => onDelete(item)}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>
              );
            })}
          </Box>

          {cartItems.length !== 0 ? (
            <Box className="basket-bottom">
              <span className="price">
                Total: ${totalPrice} ({itemsPrice} + {deliveryPrice})
              </span>
              <Button variant="contained" onClick={proceedOrderHandler}>
                Order
              </Button>
            </Box>
          ) : (
            <Box className="basket-bottom">
              <span className="price">Total: $0</span>
              <Button variant="contained" disabled>
                Order
              </Button>
            </Box>
          )}
        </Stack>
      </Menu>
    </Box>
  );
}
