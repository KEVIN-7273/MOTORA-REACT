import React from "react";
import PartsSlider from "../../components/partsSlider";
import useRecentParts from "../../hooks/useRecentParts";
import { CartItem } from "../../../lib/types/search";

interface RecentPartsProps {
  onAdd: (item: CartItem) => void;
  exceptId?: string;
}

export default function RecentParts(props: RecentPartsProps) {
  const { onAdd, exceptId } = props;
  const { recentParts } = useRecentParts();
  const list = recentParts.filter((ele) => ele._id !== exceptId);

  if (!list.length) return null;

  return (
    <PartsSlider
      id="recent"
      title="Recently viewed"
      subtitle="Parts you looked at before"
      products={list}
      onAdd={onAdd}
      emptyText=""
    />
  );
}
