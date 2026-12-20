import { Member } from "./member";
import { Product } from "./product";

/** REACT APP STATE */
export interface AppRootState {
  homePage: HomePageState;
  productsPage: ProductsPageState;
}

/** HOMEPAGE */
export interface HomePageState {
  popularParts: Product[];
  newParts: Product[];
  topUsers: Member[];
}

/** PRODUCTS PAGE */
export interface ProductsPageState {
  store: Member | null;
  chosenProduct: Product | null;
  products: Product[];
}
