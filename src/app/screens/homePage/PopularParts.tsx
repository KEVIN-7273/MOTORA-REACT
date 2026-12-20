import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import PartsSlider from "../../components/partsSlider";
import { retrievePopularParts } from "./selector";
import { CartItem } from "../../../lib/types/search";

/** REDUX SLICE & SELECTOR **/
const popularPartsRetriever = createSelector(
  retrievePopularParts,
  (popularParts) => ({ popularParts })
);

interface PopularPartsProps {
  loading: boolean;
  onAdd: (item: CartItem) => void;
}

export default function PopularParts(props: PopularPartsProps) {
  const { loading, onAdd } = props;
  const { popularParts } = useSelector(popularPartsRetriever);

  return (
    <PartsSlider
      id="popular"
      title="Popular parts"
      subtitle="Most viewed by our customers"
      products={popularParts}
      loading={loading}
      onAdd={onAdd}
      viewAllLink="/products"
      emptyText="Popular parts are not available!"
    />
  );
}
