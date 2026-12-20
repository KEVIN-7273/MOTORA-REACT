import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import CarSelector from "./CarSelector";
import Categories from "./Categories";
import PopularParts from "./PopularParts";
import NewParts from "./NewParts";
import StoreInfo from "./StoreInfo";
import TopCustomers from "./TopCustomers";
import { setNewParts, setPopularParts, setTopUsers } from "./slice";
import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import "../../../css/home.css";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularParts: (data: Product[]) => dispatch(setPopularParts(data)),
  setNewParts: (data: Product[]) => dispatch(setNewParts(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
});

export default function HomePage() {
  const { setPopularParts, setNewParts, setTopUsers } =
    actionDispatch(useDispatch());

  useEffect(() => {
    const product = new ProductService();

    product
      .getProducts({ page: 1, limit: 4, order: "productViews" })
      .then((data) => setPopularParts(data))
      .catch((err) => console.log(err));

    product
      .getProducts({ page: 1, limit: 4, order: "createdAt" })
      .then((data) => setNewParts(data))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getTopUsers()
      .then((data) => setTopUsers(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
