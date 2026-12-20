import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { useParams } from "react-router-dom";
import { Box, Button, Container, Rating, Stack } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import Reviews from "./Reviews";
import { setChosenProduct, setStore } from "./slice";
import { retrieveChosenProduct, retrieveStore } from "./selector";
import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import { Vehicle } from "../../../lib/types/vehicle";
import { CartItem } from "../../../lib/types/search";
import { serverApi } from "../../../lib/config";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setStore: (data: Member) => dispatch(setStore(data)),
  setChosenProduct: (data: Product) => dispatch(setChosenProduct(data)),
});

const chosenProductRetriever = createSelector(
  retrieveChosenProduct,
  (chosenProduct) => ({ chosenProduct })
);

const storeRetriever = createSelector(retrieveStore, (store) => ({ store }));

interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProduct(props: ChosenProductProps) {
  const { onAdd } = props;
  const { productId } = useParams<{ productId: string }>();
  const { setStore, setChosenProduct } = actionDispatch(useDispatch());
  const { chosenProduct } = useSelector(chosenProductRetriever);
  const { store } = useSelector(storeRetriever);
  const [imageIndex, setImageIndex] = useState<number>(0);

  const getProductHandler = () => {
    const product = new ProductService();
    product
      .getProduct(productId)
      .then((data) => setChosenProduct(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    setImageIndex(0);
    getProductHandler();

    const member = new MemberService();
    member
      .getStore()
      .then((data) => setStore(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  if (!chosenProduct || chosenProduct._id !== productId) return null;

  const images = chosenProduct.productImages.length
    ? chosenProduct.productImages.map((image) => `${serverApi}/${image}`)
    : ["/img/part-placeholder.svg"];
  const vehicles = chosenProduct.productVehicles as Vehicle[];

  return (
    <div className="chosen-product">
      <Container>
        <Stack className="chosen-frame">
          <Stack className="chosen-gallery">
            <Box className="main-image">
              <img src={images[imageIndex]} alt={chosenProduct.productName} />
            </Box>
            {images.length > 1 && (
              <Stack className="thumbs">
                {images.map((image, index) => (
                  <Box
                    key={image}
                    className={index === imageIndex ? "thumb active" : "thumb"}
                    onClick={() => setImageIndex(index)}
                  >
                    <img src={image} alt="" />
                  </Box>
                ))}
              </Stack>
            )}
          </Stack>

          <Stack className="chosen-info">
            <span className="info-category">
              {chosenProduct.productCategory.replace("_", " & ")}
            </span>
            <Box className="info-name">{chosenProduct.productName}</Box>
            <Box className="info-sub">
              {chosenProduct.productBrand} · {chosenProduct.productPartNumber}
            </Box>
            <Stack className="info-rating">
              <Rating
                value={chosenProduct.productRating}
                precision={0.5}
                readOnly
              />
              <span>
                {chosenProduct.productRating.toFixed(1)} (
                {chosenProduct.productReviews} reviews)
              </span>
              <span className="views">
                <VisibilityOutlinedIcon fontSize="small" />
                {chosenProduct.productViews}
              </span>
            </Stack>
            <Box className="info-desc">
              {chosenProduct.productDesc
                ? chosenProduct.productDesc
                : "No description"}
            </Box>

            <Box className="vehicles-title">Fits these cars</Box>
            <Stack className="vehicle-chips">
              {vehicles.length !== 0 ? (
                vehicles.map((vehicle: Vehicle) => (
                  <span key={vehicle._id} className="vehicle-chip">
                    {vehicle.vehicleBrand} {vehicle.vehicleModel}{" "}
                    {vehicle.vehicleYear}
                  </span>
                ))
              ) : (
                <span className="vehicle-chip universal">
                  Universal part (fits all cars)
                </span>
              )}
            </Stack>

            {store && (
              <Stack className="store-box">
                <img
                  src={
                    store.memberImage
                      ? `${serverApi}/${store.memberImage}`
                      : "/icons/default-user.svg"
                  }
                  alt=""
                />
                <Box>
                  <Box className="store-name">Sold by MOTORA</Box>
                  <Box className="store-phone">
                    <PhoneOutlinedIcon fontSize="small" /> {store.memberPhone}
                  </Box>
                </Box>
              </Stack>
            )}

            <Stack className="buy-box">
              <Box>
                <Box className="info-price">${chosenProduct.productPrice}</Box>
                <Box className="info-stock">
                  {chosenProduct.productLeftCount > 0
                    ? `In stock: ${chosenProduct.productLeftCount}`
                    : "Sold out"}
                </Box>
              </Box>
              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCartOutlinedIcon />}
                className="add-button"
                disabled={chosenProduct.productLeftCount === 0}
                onClick={() => {
                  onAdd({
                    _id: chosenProduct._id,
                    quantity: 1,
                    name: chosenProduct.productName,
                    price: chosenProduct.productPrice,
                    image: chosenProduct.productImages[0],
                  });
                }}
              >
                Add to cart
              </Button>
            </Stack>
          </Stack>
        </Stack>

        <Reviews productId={productId} reloadProduct={getProductHandler} />
      </Container>
    </div>
  );
}
