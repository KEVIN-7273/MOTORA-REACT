import React, { useEffect, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { Autocomplete, Box, InputAdornment, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ProductService from "../../services/ProductService";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

interface NavSearchProps {
  className?: string;
  onDone?: () => void;
}

export default function NavSearch(props: NavSearchProps) {
  const { className, onDone } = props;
  const history = useHistory();
  const location = useLocation();
  const [text, setText] = useState<string>("");
  const [options, setOptions] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setText("");
  }, [location.pathname, location.search]);

  useEffect(() => {
    const word = text.trim();
    if (word.length < 2) {
      setOptions([]);
      return;
    }
    setLoading(true);
    // har bir harfda emas, yozib bo'lgandan keyin so'rov yuboriladi
    const timer = setTimeout(() => {
      const product = new ProductService();
      product
        .getProducts({ page: 1, limit: 6, order: "productViews", search: word })
        .then((data) => setOptions(data))
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [text]);

  /** HANDLERS **/
  const selectHandler = (value: Product | string | null) => {
    if (!value) return;
    if (typeof value === "string") {
      const word = value.trim();
      if (!word) return;
      history.push(`/products?search=${encodeURIComponent(word)}`);
    } else {
      history.push(`/products/${value._id}`);
    }
    setText("");
    setOptions([]);
    onDone?.();
  };

  return (
    <Autocomplete
      className={`nav-search ${className ?? ""}`}
      freeSolo
      size="small"
      value={null}
      inputValue={text}
      options={options}
      loading={loading}
      filterOptions={(list) => list}
      getOptionLabel={(option) =>
        typeof option === "string" ? option : option.productName
      }
      onInputChange={(e, value, reason) => {
        if (reason !== "reset") setText(value);
      }}
      onChange={(e, value) => selectHandler(value)}
      noOptionsText="No parts found"
      loadingText="Searching..."
      componentsProps={{
        paper: { className: "nav-search-paper" },
        popper: { placement: "bottom-end" },
      }}
      renderOption={(optionProps, option) => (
        <li {...optionProps} key={option._id}>
          <Box className="search-option">
            <img src={`${serverApi}/${option.productImages[0]}`} alt="" />
            <Box className="search-option-text">
              <b>{option.productName}</b>
              <span>
                {option.productBrand} · {option.productPartNumber}
              </span>
            </Box>
            <Box className="search-option-price">${option.productPrice}</Box>
          </Box>
        </li>
      )}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Search parts or part no."
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      )}
    />
  );
}
