import React from "react";
import CarSelector from "./CarSelector";
import Categories from "./Categories";
import PopularParts from "./PopularParts";
import NewParts from "./NewParts";
import StoreInfo from "./StoreInfo";
import TopCustomers from "./TopCustomers";
import "../../../css/home.css";

export default function HomePage() {
  return (
    <div className="homepage">
      <CarSelector />
      <Categories />
      <PopularParts />
      <StoreInfo />
      <NewParts />
      <TopCustomers />
    </div>
  );
}
