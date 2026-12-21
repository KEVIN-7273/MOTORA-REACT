import React from "react";
import { motion } from "framer-motion";
import { Box, Button, Dialog, Stack } from "@mui/material";
import { Order } from "../../../lib/types/order";

interface OrderSuccessProps {
  order: Order | null;
  count: number;
  onClose: () => void;
  onOrders: () => void;
}

export default function OrderSuccess(props: OrderSuccessProps) {
  const { order, count, onClose, onOrders } = props;

  return (
    <Dialog
      open={!!order}
      onClose={onClose}
      PaperProps={{ className: "order-success" }}
    >
      <Stack className="success-box">
        <motion.svg
          className="success-check"
          viewBox="0 0 80 80"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
        >
          <circle cx="40" cy="40" r="38" />
          <motion.path
            d="M24 41 L35 52 L57 29"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.25, duration: 0.45, ease: "easeOut" }}
          />
        </motion.svg>
        <Box className="success-title">Order placed!</Box>
        {order && (
          <p className="success-text">
            Order <b>#{order._id.slice(-6).toUpperCase()}</b> with {count}{" "}
            {count === 1 ? "part" : "parts"} for <b>${order.orderTotal}</b> is
            waiting for payment.
          </p>
        )}
        <Stack className="success-actions">
          <Button variant="outlined" onClick={onClose}>
            Continue shopping
          </Button>
          <Button variant="contained" onClick={onOrders}>
            Go to my orders
          </Button>
        </Stack>
      </Stack>
    </Dialog>
  );
}
