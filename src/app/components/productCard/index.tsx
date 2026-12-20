import React from "react";
import { useHistory } from "react-router-dom";
import { Box, Button, Rating, Stack, Tooltip } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import { serverApi } from "../../../lib/config";
import "../../../css/productCard.css";

interface ProductCardProps {
  product: Product;
  onAdd?: (item: CartItem) => void;
  view?: "grid" | "list";
}

export default function ProductCard(props: ProductCardProps) {
  const { product, onAdd, view = "grid" } = props;
  const history = useHistory();

  const imagePath = product.productImages[0]
    ? `${serverApi}/${product.productImages[0]}`
    : "/img/part-placeholder.svg";
  const soldOut = product.productLeftCount === 0;
  const fits = product.productVehicles.length;

  /** HANDLERS **/
  const addHandler = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!onAdd) return;
    onAdd({
      _id: product._id,
      quantity: 1,
      name: product.productName,
      price: product.productPrice,
      image: product.productImages[0],
    });
  };

  return (
    <Stack
      className={`product-card ${view}`}
      onClick={() => history.push(`/products/${product._id}`)}
    >
      <Box className="card-image">
        <img src={imagePath} alt={product.productName} loading="lazy" />
        <span className="card-category">
          {product.productCategory.replace("_", " & ")}
        </span>
        {soldOut ? (
          <span className="card-stock sold">Sold out</span>
        ) : product.productLeftCount < 10 ? (
          <span className="card-stock">Only {product.productLeftCount} left</span>
        ) : null}
      </Box>

      <Stack className="card-body">
        <Box className="card-sub">
          {product.productBrand} · {product.productPartNumber}
        </Box>
        <Box className="card-name">{product.productName}</Box>
        <Stack className="card-meta">
          <Rating
            value={product.productRating}
            precision={0.5}
            size="small"
            readOnly
          />
          <span>({product.productReviews})</span>
          <span className="card-views">
            <VisibilityOutlinedIcon /> {product.productViews}
          </span>
        </Stack>
        <span className={fits ? "card-fits" : "card-fits universal"}>
          {fits ? `Fits ${fits} car${fits > 1 ? "s" : ""}` : "Universal part"}
        </span>
        <Stack className="card-bottom">
          <Box className="card-price">${product.productPrice}</Box>
          {onAdd && (
            <Tooltip title={soldOut ? "Sold out" : "Add to cart"} arrow>
              <span>
                <Button
                  variant="contained"
                  size="small"
                  className="card-cart"
                  disabled={soldOut}
                  onClick={addHandler}
                  startIcon={<AddShoppingCartIcon />}
                >
                  Add
                </Button>
              </span>
            </Tooltip>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
}
