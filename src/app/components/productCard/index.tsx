import React from "react";
import { useHistory } from "react-router-dom";
import { Box, IconButton, Stack } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import { serverApi } from "../../../lib/config";

interface ProductCardProps {
  product: Product;
  onAdd?: (item: CartItem) => void;
}

export default function ProductCard(props: ProductCardProps) {
  const { product, onAdd } = props;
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
          {onAdd && (
            <IconButton
              className="card-cart"
              aria-label="add to cart"
              disabled={product.productLeftCount === 0}
              onClick={(e) => {
                e.stopPropagation();
                onAdd({
                  _id: product._id,
                  quantity: 1,
                  name: product.productName,
                  price: product.productPrice,
                  image: product.productImages[0],
                });
              }}
            >
              <ShoppingCartOutlinedIcon />
            </IconButton>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
}
