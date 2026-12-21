import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import CarSelector from "./CarSelector";
import Categories from "./Categories";
import PopularParts from "./PopularParts";
import NewParts from "./NewParts";
import RecentParts from "./RecentParts";
import Statistics from "./Statistics";
import WhyUs from "./WhyUs";
import Brands from "./Brands";
import TopCustomers from "./TopCustomers";
import { setNewParts, setPopularParts, setTopUsers } from "./slice";
import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import { CartItem } from "../../../lib/types/search";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import "../../../css/home.css";
import usePageTitle from "../../hooks/usePageTitle";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularParts: (data: Product[]) => dispatch(setPopularParts(data)),
  setNewParts: (data: Product[]) => dispatch(setNewParts(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
});

interface HomePageProps {
  onAdd: (item: CartItem) => void;
}

export default function HomePage(props: HomePageProps) {
  const { onAdd } = props;
  usePageTitle();
  const { setPopularParts, setNewParts, setTopUsers } =
    actionDispatch(useDispatch());
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const product = new ProductService();
    const member = new MemberService();

    Promise.allSettled([
      product
        .getProducts({ page: 1, limit: 8, order: "productViews" })
        .then((data) => setPopularParts(data)),
      product
        .getProducts({ page: 1, limit: 8, order: "createdAt" })
        .then((data) => setNewParts(data)),
      member.getTopUsers().then((data) => setTopUsers(data)),
    ]).then(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="homepage">
      <CarSelector />
      <Categories />
      <PopularParts loading={loading} onAdd={onAdd} />
      <Statistics />
      <NewParts loading={loading} onAdd={onAdd} />
      <RecentParts onAdd={onAdd} />
      <WhyUs />
      <Brands />
      <TopCustomers />
    </div>
  );
}
