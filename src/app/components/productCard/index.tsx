import React from "react";
import { useHistory } from "react-router-dom";
import { Box, IconButton, Stack } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard(props: ProductCardProps) {
  const { product } = props;
  const history = useHistory();

  const imagePath = product.productImages[0]
    ? `${serverApi}/${product.productImages[0]}`
    : "/img/part-placeholder.svg";

  return (
    <Stack
      className="product-card"
      onClick={() => history.push(`/products/${product._id}`)}
    >
      <Box className="card-image">
        <img src={imagePath} alt={product.productName} />
        <span className="card-category">
          {product.productCategory.replace("_", " & ")}
        </span>
      </Box>
      <Stack className="card-body">
        <Box className="card-name">{product.productName}</Box>
        <Box className="card-sub">
          {product.productBrand} · {product.productPartNumber}
        </Box>
        <Stack className="card-meta">
          <span>
            <StarRoundedIcon className="star" />{" "}
            {product.productRating.toFixed(1)}
          </span>
          <span>
            <VisibilityOutlinedIcon /> {product.productViews}
          </span>
        </Stack>
        <Stack className="card-bottom">
          <Box className="card-price">${product.productPrice}</Box>
          <IconButton
            className="card-cart"
            aria-label="add to cart"
            onClick={(e) => e.stopPropagation()}
          >
            <ShoppingCartOutlinedIcon />
          </IconButton>
        </Stack>
      </Stack>
    </Stack>
  );
}
