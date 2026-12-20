import { createSelector } from "@reduxjs/toolkit";
import { AppRootState } from "../../../lib/types/screen";

const selectHomePage = (state: AppRootState) => state.homePage;

export const retrievePopularParts = createSelector(
  selectHomePage,
  (HomePage) => HomePage.popularParts
);

export const retrieveNewParts = createSelector(
  selectHomePage,
  (HomePage) => HomePage.newParts
);

export const retrieveTopUsers = createSelector(
  selectHomePage,
  (HomePage) => HomePage.topUsers
);
