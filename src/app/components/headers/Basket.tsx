import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import {
  Badge,
  Box,
  Button,
  Drawer,
  IconButton,
  LinearProgress,
  Stack,
} from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CloseIcon from "@mui/icons-material/Close";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import RemoveShoppingCartOutlinedIcon from "@mui/icons-material/RemoveShoppingCartOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { AnimatePresence, motion } from "framer-motion";
import { CartItem } from "../../../lib/types/search";
import { Messages, serverApi } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import OrderSuccess from "../orderSuccess";
import { Order } from "../../../lib/types/order";

const FREE_DELIVERY_FROM = 100;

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
  const [open, setOpen] = useState<boolean>(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [placedCount, setPlacedCount] = useState<number>(0);

  const itemsPrice: number = cartItems.reduce(
    (a: number, c: CartItem) => a + c.quantity * c.price,
    0
  );
  const deliveryPrice: number = itemsPrice < FREE_DELIVERY_FROM ? 5 : 0;
  const totalPrice: number = itemsPrice + deliveryPrice;
  const count: number = cartItems.reduce((a, c) => a + c.quantity, 0);
  const progress = Math.min((itemsPrice / FREE_DELIVERY_FROM) * 100, 100);

  /** HANDLERS **/
  const proceedOrderHandler = async () => {
    try {
      setOpen(false);
      if (!authMember) throw new Error(Messages.error2);

      const order = new OrderService();
      const result = await order.createOrder(cartItems);

      setPlacedCount(count);
      setPlacedOrder(result);
      onDeleteAll();
      setOrderBuilder(new Date());
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <>
      <IconButton aria-label="cart" onClick={() => setOpen(true)}>
        <Badge badgeContent={count} color="primary">
          <ShoppingCartOutlinedIcon className="cart-icon" />
        </Badge>
      </IconButton>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ className: "basket-drawer" }}
      >
        <Stack className="basket-head">
          <Box className="basket-title">
            Your cart <span>({count})</span>
          </Box>
          <Stack className="basket-head-actions">
            {cartItems.length !== 0 && (
              <IconButton size="small" onClick={onDeleteAll} title="Clear cart">
                <DeleteOutlineIcon />
              </IconButton>
            )}
            <IconButton size="small" onClick={() => setOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>
        </Stack>

        {cartItems.length === 0 ? (
          <Stack className="basket-empty">
            <RemoveShoppingCartOutlinedIcon />
            <Box className="empty-title">Cart is empty!</Box>
            <Box className="empty-text">Add some parts for your car.</Box>
            <Button
              variant="contained"
              onClick={() => {
                setOpen(false);
                history.push("/products");
              }}
            >
              Browse parts
            </Button>
          </Stack>
        ) : (
          <>
            <Box className="delivery-progress">
              <Box className="delivery-progress-text">
                <LocalShippingOutlinedIcon fontSize="small" />
                {itemsPrice >= FREE_DELIVERY_FROM
                  ? "You get free delivery!"
                  : `Add $${FREE_DELIVERY_FROM - itemsPrice} more for free delivery`}
              </Box>
              <LinearProgress variant="determinate" value={progress} />
            </Box>

            <Box className="basket-items">
              <AnimatePresence initial={false}>
                {cartItems.map((item: CartItem) => {
                  const imagePath = item.image
                    ? `${serverApi}/${item.image}`
                    : "/img/part-placeholder.svg";
                  return (
                    <motion.div
                      key={item._id}
                      className="basket-item"
                      layout
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                    >
                      <img src={imagePath} className="basket-img" alt="" />
                      <Box className="basket-item-info">
                        <Box className="basket-item-name">{item.name}</Box>
                        <Box className="basket-item-price">${item.price}</Box>
                        <Stack className="basket-qty">
                          <IconButton size="small" onClick={() => onRemove(item)}>
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          <span>{item.quantity}</span>
                          <IconButton
                            size="small"
                            onClick={() => onAdd({ ...item, quantity: 1 })}
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      </Box>
                      <Stack className="basket-item-right">
                        <IconButton
                          size="small"
                          className="cancel-btn"
                          onClick={() => onDelete(item)}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                        <b>${item.price * item.quantity}</b>
                      </Stack>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </Box>

            <Box className="basket-summary">
              <Stack className="summary-row">
                <span>Products</span>
                <span>${itemsPrice}</span>
              </Stack>
              <Stack className="summary-row">
                <span>Delivery</span>
                <span>{deliveryPrice ? `$${deliveryPrice}` : "Free"}</span>
              </Stack>
              <Stack className="summary-row total">
                <span>Total</span>
                <span>${totalPrice}</span>
              </Stack>
              <Button
                variant="contained"
                size="large"
                fullWidth
                className="order-now"
                onClick={proceedOrderHandler}
              >
                Order now
              </Button>
            </Box>
          </>
        )}
      </Drawer>

      <OrderSuccess
        order={placedOrder}
        count={placedCount}
        onClose={() => setPlacedOrder(null)}
        onOrders={() => {
          setPlacedOrder(null);
          history.push("/orders");
        }}
      />
    </>
  );
}
