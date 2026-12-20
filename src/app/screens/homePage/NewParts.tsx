import React from "react";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import PartsSlider from "../../components/partsSlider";
import { retrieveNewParts } from "./selector";
import { CartItem } from "../../../lib/types/search";

/** REDUX SLICE & SELECTOR **/
const newPartsRetriever = createSelector(retrieveNewParts, (newParts) => ({
  newParts,
}));

interface NewPartsProps {
  loading: boolean;
  onAdd: (item: CartItem) => void;
}

export default function NewParts(props: NewPartsProps) {
  const { loading, onAdd } = props;
  const { newParts } = useSelector(newPartsRetriever);

  return (
    <PartsSlider
      id="new"
      title="New arrivals"
      subtitle="Fresh parts in our store"
      products={newParts}
      loading={loading}
      onAdd={onAdd}
      viewAllLink="/products"
      emptyText="New parts are not available!"
    />
  );
}
