import React, { ChangeEvent, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { useHistory, useLocation } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  IconButton,
  InputAdornment,
  Pagination,
  Stack,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import ProductCard from "../../components/productCard";
import { setProducts } from "./slice";
import { retrieveProducts } from "./selector";
import { ProductCategory } from "../../../lib/enums/product.enum";
import { Product, ProductInquiry } from "../../../lib/types/product";
import { Vehicle } from "../../../lib/types/vehicle";
import { CartItem } from "../../../lib/types/search";
import ProductService from "../../services/ProductService";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
});

const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));

const sorts = [
  { value: "createdAt", label: "New" },
  { value: "productPrice", label: "Price" },
  { value: "productViews", label: "Popular" },
  { value: "productRating", label: "Rating" },
];

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products(props: ProductsProps) {
  const { onAdd } = props;
  const { setProducts } = actionDispatch(useDispatch());
  const { products } = useSelector(productsRetriever);
  const history = useHistory();
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const categoryParam = query.get("category") as ProductCategory | null;
  const vehicleParam = query.get("vehicleId");

  const carJson: string | null = localStorage.getItem("myCar");
  const myCar: Vehicle | null = carJson ? JSON.parse(carJson) : null;

  const [productSearch, setProductSearch] = useState<ProductInquiry>({
    page: 1,
    limit: 8,
    order: "createdAt",
    productCategory: categoryParam ?? undefined,
    vehicleId: vehicleParam ?? undefined,
    search: "",
  });
  const [searchText, setSearchText] = useState<string>("");

  useEffect(() => {
    setProductSearch((prev) => {
      const category = categoryParam ?? undefined;
      const vehicleId = vehicleParam ?? undefined;
      if (prev.productCategory === category && prev.vehicleId === vehicleId)
        return prev;
      return { ...prev, page: 1, productCategory: category, vehicleId };
    });
  }, [categoryParam, vehicleParam]);

  useEffect(() => {
    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSearch]);

  useEffect(() => {
    if (searchText === "" && productSearch.search !== "") {
      setProductSearch({ ...productSearch, page: 1, search: "" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  /** HANDLERS **/
  const changeUrl = (category?: ProductCategory, vehicleId?: string) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (vehicleId) params.set("vehicleId", vehicleId);
    const text = params.toString();
    history.push(text ? `/products?${text}` : "/products");
  };

  const searchCategoryHandler = (category?: ProductCategory) => {
    changeUrl(category, productSearch.vehicleId);
  };

  const clearCarHandler = () => {
    changeUrl(productSearch.productCategory, undefined);
  };

  const searchOrderHandler = (order: string) => {
    setProductSearch({ ...productSearch, page: 1, order: order });
  };

  const searchProductHandler = () => {
    setProductSearch({ ...productSearch, page: 1, search: searchText });
  };

  const paginationHandler = (e: ChangeEvent<any>, value: number) => {
    setProductSearch({ ...productSearch, page: value });
  };

  const showCar = myCar && myCar._id === productSearch.vehicleId;

  return (
    <div className="products">
      <Container>
        <Stack className="products-head">
          <Box>
            <Box className="page-title">Spare parts</Box>
            <Box className="page-subtitle">
              Parts for Hyundai, Kia, Genesis and KGM
            </Box>
          </Box>
          <TextField
            size="small"
            className="search-input"
            placeholder="Name, brand or part number"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") searchProductHandler();
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={searchProductHandler}>
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Stack>

        <Stack className="my-car-bar">
          <DirectionsCarOutlinedIcon />
          {showCar ? (
            <>
              <span>
                Showing parts for{" "}
                <b>
                  {myCar.vehicleBrand} {myCar.vehicleModel} {myCar.vehicleYear}
                </b>
              </span>
              <Button size="small" onClick={clearCarHandler}>
                Show all cars
              </Button>
            </>
          ) : (
            <>
              <span>Showing parts for all cars.</span>
              <Button size="small" onClick={() => history.push("/")}>
                Choose my car
              </Button>
            </>
          )}
        </Stack>

        <Stack className="filter-bar">
          <Stack className="category-chips">
            <Button
              variant={!productSearch.productCategory ? "contained" : "outlined"}
              className="chip"
              onClick={() => searchCategoryHandler(undefined)}
            >
              All
            </Button>
            {Object.values(ProductCategory).map((category) => (
              <Button
                key={category}
                variant={
                  productSearch.productCategory === category
                    ? "contained"
                    : "outlined"
                }
                className="chip"
                onClick={() => searchCategoryHandler(category)}
              >
                {category.replace("_", " & ")}
              </Button>
            ))}
          </Stack>
          <Stack className="sort-buttons">
            {sorts.map((sort) => (
              <Button
                key={sort.value}
                size="small"
                variant={productSearch.order === sort.value ? "contained" : "text"}
                onClick={() => searchOrderHandler(sort.value)}
              >
                {sort.label}
              </Button>
            ))}
          </Stack>
        </Stack>

        <Stack className="cards-frame">
          {products.length !== 0 ? (
            products.map((product: Product) => (
              <ProductCard key={product._id} product={product} onAdd={onAdd} />
            ))
          ) : (
            <Box className="no-data">Parts are not available!</Box>
          )}
        </Stack>

        <Stack className="pagination-section">
          <Pagination
            count={
              products.length === productSearch.limit
                ? productSearch.page + 1
                : productSearch.page
            }
            page={productSearch.page}
            onChange={paginationHandler}
            color="primary"
            shape="rounded"
          />
        </Stack>
      </Container>
    </div>
  );
}
