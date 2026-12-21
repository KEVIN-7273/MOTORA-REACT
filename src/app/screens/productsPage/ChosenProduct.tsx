import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { Link, useParams } from "react-router-dom";
import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  IconButton,
  Rating,
  Skeleton,
  Stack,
  Tab,
  Tabs,
  Tooltip,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { FreeMode, Navigation, Thumbs, Zoom } from "swiper/modules";
import { motion } from "framer-motion";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DoneIcon from "@mui/icons-material/Done";
import Reviews from "./Reviews";
import PartsSlider from "../../components/partsSlider";
import RecentParts from "../homePage/RecentParts";
import { setChosenProduct, setStore } from "./slice";
import { retrieveChosenProduct, retrieveStore } from "./selector";
import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import { Vehicle } from "../../../lib/types/vehicle";
import { CartItem } from "../../../lib/types/search";
import { serverApi } from "../../../lib/config";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import useRecentParts from "../../hooks/useRecentParts";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/zoom";
import usePageTitle from "../../hooks/usePageTitle";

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
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [tab, setTab] = useState<string>("description");
  const [related, setRelated] = useState<Product[]>([]);
  const [copied, setCopied] = useState<boolean>(false);
  const { addRecentPart } = useRecentParts();
  usePageTitle(
    chosenProduct?._id === productId ? chosenProduct.productName : "Spare part",
  );

  const getProductHandler = () => {
    const product = new ProductService();
    product
      .getProduct(productId)
      .then((data) => setChosenProduct(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    setQuantity(1);
    setTab("description");
    setThumbsSwiper(null);
    window.scrollTo(0, 0);
    getProductHandler();

    const member = new MemberService();
    member
      .getStore()
      .then((data) => setStore(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (chosenProduct && chosenProduct._id === productId)
      addRecentPart(chosenProduct);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chosenProduct?._id, productId]);

  const category = chosenProduct?.productCategory;
  useEffect(() => {
    if (!category) return;
    const product = new ProductService();
    product
      .getProducts({ page: 1, limit: 9, order: "productViews", productCategory: category })
      .then((data) => setRelated(data.filter((ele) => ele._id !== productId)))
      .catch((err) => console.log(err));
  }, [category, productId]);

  if (!chosenProduct || chosenProduct._id !== productId) {
    return (
      <div className="chosen-product">
        <Container>
          <Stack className="chosen-frame">
            <Skeleton variant="rounded" className="skeleton-gallery" />
            <Stack className="chosen-info">
              <Skeleton width="20%" />
              <Skeleton width="70%" height={50} />
              <Skeleton width="40%" />
              <Skeleton variant="rounded" height={120} />
            </Stack>
          </Stack>
        </Container>
      </div>
    );
  }

  const images = chosenProduct.productImages.length
    ? chosenProduct.productImages.map((image) => `${serverApi}/${image}`)
    : ["/img/part-placeholder.svg"];
  const vehicles = chosenProduct.productVehicles as Vehicle[];
  const [description, photoCredit] = (chosenProduct.productDesc ?? "").split(
    "\n\nPhoto:"
  );
  const left = chosenProduct.productLeftCount;
  const categoryName = chosenProduct.productCategory.replace("_", " & ");

  /** HANDLERS **/
  const copyHandler = () => {
    navigator.clipboard
      .writeText(chosenProduct.productPartNumber)
      .then(() => setCopied(true))
      .catch((err) => console.log(err));
  };

  const addHandler = () => {
    onAdd({
      _id: chosenProduct._id,
      quantity: quantity,
      name: chosenProduct.productName,
      price: chosenProduct.productPrice,
      image: chosenProduct.productImages[0],
    });
    setQuantity(1);
  };

  return (
    <div className="chosen-product">
      <Container>
        <Breadcrumbs
          className="chosen-crumbs"
          separator={<NavigateNextIcon fontSize="small" />}
        >
          <Link to="/">Home</Link>
          <Link to="/products">Parts</Link>
          <Link
            to={`/products?category=${chosenProduct.productCategory}`}
            className="capitalize"
          >
            {categoryName.toLowerCase()}
          </Link>
          <span>{chosenProduct.productName}</span>
        </Breadcrumbs>

        <Stack className="chosen-frame">
          <motion.div
            className="chosen-gallery"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Swiper
              className="main-swiper"
              modules={[FreeMode, Navigation, Thumbs, Zoom]}
              navigation={images.length > 1}
              zoom
              loop={images.length > 1}
              thumbs={{
                swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
              }}
            >
              {images.map((image) => (
                <SwiperSlide key={image}>
                  <div className="swiper-zoom-container">
                    <img src={image} alt={chosenProduct.productName} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {images.length > 1 && (
              <Swiper
                className="thumbs-swiper"
                modules={[FreeMode, Thumbs]}
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                freeMode
                watchSlidesProgress
              >
                {images.map((image) => (
                  <SwiperSlide key={image}>
                    <img src={image} alt="" />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
            <Box className="zoom-hint">Double click the photo to zoom</Box>
          </motion.div>

          <motion.div
            className="chosen-info"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="info-category">{categoryName}</span>
            <Box className="info-name">{chosenProduct.productName}</Box>
            <Box className="info-sub">
              {chosenProduct.productBrand} · Part no.{" "}
              <b>{chosenProduct.productPartNumber}</b>
              <Tooltip title={copied ? "Copied!" : "Copy part number"}>
                <IconButton
                  size="small"
                  className={`copy-button ${copied ? "copied" : ""}`}
                  onClick={copyHandler}
                >
                  {copied ? (
                    <DoneIcon fontSize="inherit" />
                  ) : (
                    <ContentCopyIcon fontSize="inherit" />
                  )}
                </IconButton>
              </Tooltip>
            </Box>
            <Stack className="info-rating">
              <Rating
                value={chosenProduct.productRating}
                precision={0.5}
                readOnly
              />
              <span>
                {chosenProduct.productRating.toFixed(1)} ·{" "}
                {chosenProduct.productReviews} reviews
              </span>
              <span className="views">
                <VisibilityOutlinedIcon fontSize="small" />
                {chosenProduct.productViews} views
              </span>
            </Stack>

            <Box className="info-price">${chosenProduct.productPrice}</Box>
            <Box className={left > 0 ? "info-stock in" : "info-stock out"}>
              {left > 0 ? <CheckCircleIcon /> : <CancelIcon />}
              {left > 0
                ? left < 10
                  ? `Only ${left} left in stock`
                  : `In stock (${left})`
                : "Sold out"}
            </Box>

            <Stack className="buy-row">
              <Stack className="qty-box">
                <IconButton
                  size="small"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(quantity - 1)}
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <span>{quantity}</span>
                <IconButton
                  size="small"
                  disabled={quantity >= left}
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Stack>
              <Button
                variant="contained"
                size="large"
                startIcon={<AddShoppingCartIcon />}
                className="add-button"
                disabled={left === 0}
                onClick={addHandler}
              >
                Add to cart · ${chosenProduct.productPrice * quantity}
              </Button>
            </Stack>

            <Stack className="perks">
              <Box>
                <VerifiedOutlinedIcon /> Checked quality
              </Box>
              <Box>
                <LocalShippingOutlinedIcon /> Free delivery from $100
              </Box>
              <Box>
                <ReplayOutlinedIcon /> Easy return in 14 days
              </Box>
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
          </motion.div>
        </Stack>

        <Box className="detail-tabs">
          <Tabs
            value={tab}
            onChange={(e, value) => setTab(value)}
            variant="scrollable"
            scrollButtons={false}
          >
            <Tab label="Description" value="description" />
            <Tab label={`Compatibility (${vehicles.length || "all"})`} value="fits" />
            <Tab label={`Reviews (${chosenProduct.productReviews})`} value="reviews" />
          </Tabs>

          <Box className="tab-panel">
            {tab === "description" && (
              <Box>
                <p className="desc-text">
                  {description ? description : "No description"}
                </p>
                {photoCredit && (
                  <p className="photo-credit">Photo: {photoCredit.trim()}</p>
                )}
              </Box>
            )}

            {tab === "fits" &&
              (vehicles.length !== 0 ? (
                <Box className="fits-table">
                  <Stack className="fits-row head">
                    <span>Brand</span>
                    <span>Model</span>
                    <span>Year</span>
                  </Stack>
                  {vehicles.map((vehicle: Vehicle) => (
                    <Stack key={vehicle._id} className="fits-row">
                      <span>{vehicle.vehicleBrand}</span>
                      <span>{vehicle.vehicleModel}</span>
                      <span>{vehicle.vehicleYear}</span>
                    </Stack>
                  ))}
                </Box>
              ) : (
                <Box className="universal-note">
                  This is a universal part. It fits all cars with the same size
                  or socket.
                </Box>
              ))}

            {tab === "reviews" && (
              <Reviews
                productId={productId}
                rating={chosenProduct.productRating}
                count={chosenProduct.productReviews}
                reloadProduct={getProductHandler}
              />
            )}
          </Box>
        </Box>
      </Container>

      {related.length !== 0 && (
        <PartsSlider
          id="related"
          title="Related parts"
          subtitle={`More parts from ${categoryName.toLowerCase()}`}
          products={related}
          onAdd={onAdd}
          emptyText=""
        />
      )}
      <RecentParts onAdd={onAdd} exceptId={productId} />
    </div>
  );
}
