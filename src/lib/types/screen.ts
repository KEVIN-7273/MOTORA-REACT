import { Member } from "./member";
import { Order } from "./order";
import { Product } from "./product";

export interface AppRootState {
  homePage: HomePageState;
  productsPage: ProductsPageState;
  ordersPage: OrdersPageState;
}

export interface HomePageState {
  popularParts: Product[];
  newParts: Product[];
  topUsers: Member[];
}

export interface ProductsPageState {
  store: Member | null;
  chosenProduct: Product | null;
  products: Product[];
}

export interface OrdersPageState {
  pausedOrders: Order[];
  processOrders: Order[];
  finishedOrders: Order[];
}
