import React, { ChangeEvent, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { Link, useHistory, useLocation } from "react-router-dom";
import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  Drawer,
  MenuItem,
  Pagination,
  Skeleton,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import GridViewIcon from "@mui/icons-material/GridView";
import ViewListIcon from "@mui/icons-material/ViewList";
import TuneIcon from "@mui/icons-material/Tune";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { AnimatePresence, motion } from "framer-motion";
import ProductCard from "../../components/productCard";
import Filters from "./Filters";
import { setProducts } from "./slice";
import { retrieveProducts } from "./selector";
import { ProductCategory } from "../../../lib/enums/product.enum";
import { Product, ProductInquiry } from "../../../lib/types/product";
import { Vehicle } from "../../../lib/types/vehicle";
import { CartItem } from "../../../lib/types/search";
import useMyCar from "../../hooks/useMyCar";
import ProductService from "../../services/ProductService";
import usePageTitle from "../../hooks/usePageTitle";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
});

const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));

const sorts = [
  { value: "createdAt", label: "Newest first" },
  { value: "productPrice", label: "Price" },
  { value: "productViews", label: "Most popular" },
  { value: "productRating", label: "Best rating" },
];

const MAX_PRICE = 300;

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
  const searchParam = query.get("search") ?? "";

  const { myCar, saveMyCar } = useMyCar();

  const [productSearch, setProductSearch] = useState<ProductInquiry>({
    page: 1,
    limit: 9,
    order: "createdAt",
    productCategory: categoryParam ?? undefined,
    vehicleId: vehicleParam ?? undefined,
    search: searchParam,
  });
  const [searchText, setSearchText] = useState<string>(searchParam);
  const [loading, setLoading] = useState<boolean>(true);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState<number[]>([0, MAX_PRICE]);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);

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
    setSearchText(searchParam);
    setProductSearch((prev) =>
      prev.search === searchParam
        ? prev
        : { ...prev, page: 1, search: searchParam },
    );
  }, [searchParam]);

  useEffect(() => {
    setLoading(true);
    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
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

  const categoryHandler = (category?: ProductCategory) => {
    changeUrl(category, productSearch.vehicleId);
    setFiltersOpen(false);
  };

  const vehicleHandler = (vehicle?: Vehicle) => {
    if (vehicle) saveMyCar(vehicle);
    changeUrl(productSearch.productCategory, vehicle?._id);
    setFiltersOpen(false);
  };

  const searchHandler = () => {
    setProductSearch({ ...productSearch, page: 1, search: searchText });
    setFiltersOpen(false);
  };

  const sortHandler = (order: string) => {
    setProductSearch({ ...productSearch, page: 1, order: order });
  };

  const resetHandler = () => {
    setSearchText("");
    setPriceRange([0, MAX_PRICE]);
    setProductSearch({ ...productSearch, page: 1, search: "" });
    history.push("/products");
    setFiltersOpen(false);
  };

  const paginationHandler = (e: ChangeEvent<any>, value: number) => {
    setProductSearch({ ...productSearch, page: value });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const visibleProducts = products.filter(
    (product: Product) =>
      product.productPrice >= priceRange[0] &&
      product.productPrice <= priceRange[1]
  );

  const categoryName = productSearch.productCategory
    ? productSearch.productCategory.replace("_", " & ").toLowerCase()
    : null;
  const showCar = myCar && myCar._id === productSearch.vehicleId;
  usePageTitle(
    productSearch.search
      ? `Search: ${productSearch.search}`
      : categoryName
        ? `${categoryName[0].toUpperCase()}${categoryName.slice(1)} parts`
        : "Spare parts",
  );

  const filters = (
    <Filters
      category={productSearch.productCategory}
      vehicleId={productSearch.vehicleId}
      searchText={searchText}
      priceRange={priceRange}
      maxPrice={MAX_PRICE}
      setSearchText={setSearchText}
      onSearch={searchHandler}
      onCategory={categoryHandler}
      onVehicle={vehicleHandler}
      setPriceRange={setPriceRange}
      onReset={resetHandler}
    />
  );

  return (
    <div className="products">
      <Box className="products-banner">
        <Container>
          <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />}>
            <Link to="/">Home</Link>
            {categoryName ? <Link to="/products">Parts</Link> : <span>Parts</span>}
            {categoryName && <span className="crumb-current">{categoryName}</span>}
          </Breadcrumbs>
          <Box className="page-title">
            {categoryName ? (
              <span className="capitalize">{categoryName} parts</span>
            ) : (
              "All spare parts"
            )}
          </Box>
          <Box className="page-subtitle">
            {showCar
              ? `Showing parts that fit ${myCar.vehicleBrand} ${myCar.vehicleModel} ${myCar.vehicleYear}`
              : "Parts for Hyundai, Kia, Genesis, KGM and more"}
          </Box>
        </Container>
      </Box>

      <Container>
        <Stack className="products-layout">
          <Box className="filters-side">{filters}</Box>

          <Stack className="products-main">
            <Stack className="products-toolbar">
              <Button
                className="filters-button"
                variant="outlined"
                startIcon={<TuneIcon />}
                onClick={() => setFiltersOpen(true)}
              >
                Filters
              </Button>
              <Box className="result-text">
                {loading ? "Loading..." : `${visibleProducts.length} parts on this page`}
              </Box>
              <TextField
                select
                size="small"
                className="sort-select"
                value={productSearch.order}
                onChange={(e) => sortHandler(e.target.value)}
              >
                {sorts.map((sort) => (
                  <MenuItem key={sort.value} value={sort.value}>
                    {sort.label}
                  </MenuItem>
                ))}
              </TextField>
              <ToggleButtonGroup
                size="small"
                exclusive
                value={view}
                onChange={(e, value) => value && setView(value)}
              >
                <ToggleButton value="grid" aria-label="grid view">
                  <GridViewIcon fontSize="small" />
                </ToggleButton>
                <ToggleButton value="list" aria-label="list view">
                  <ViewListIcon fontSize="small" />
                </ToggleButton>
              </ToggleButtonGroup>
            </Stack>

            {loading ? (
              <Box className={`products-grid ${view}`}>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <Box key={n} className="skeleton-card">
                    <Skeleton variant="rectangular" height={190} />
                    <Skeleton width="50%" sx={{ mt: 2, mx: 2 }} />
                    <Skeleton width="80%" sx={{ mx: 2 }} />
                    <Skeleton width="35%" height={36} sx={{ mx: 2, mb: 2 }} />
                  </Box>
                ))}
              </Box>
            ) : visibleProducts.length !== 0 ? (
              <motion.div layout className={`products-grid ${view}`}>
                <AnimatePresence>
                  {visibleProducts.map((product: Product, index: number) => (
                    <motion.div
                      key={product._id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                    >
                      <ProductCard product={product} onAdd={onAdd} view={view} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <Stack className="empty-state">
                <SearchOffIcon />
                <Box className="empty-title">No parts found</Box>
                <Box className="empty-text">
                  Try another category, car or search word.
                </Box>
                <Button variant="contained" onClick={resetHandler}>
                  Reset filters
                </Button>
              </Stack>
            )}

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
          </Stack>
        </Stack>
      </Container>

      <Drawer
        anchor="left"
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        PaperProps={{ className: "filters-drawer" }}
      >
        {filters}
      </Drawer>
    </div>
  );
}
