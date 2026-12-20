import { ProductCategory, ProductStatus } from "../enums/product.enum";
import { Vehicle } from "./vehicle";

export interface Product {
  _id: string;
  productStatus: ProductStatus;
  productCategory: ProductCategory;
  productName: string;
  productBrand: string;
  productPartNumber: string;
  productPrice: number;
  productLeftCount: number;
  productDesc?: string;
  productImages: string[];
  productVehicles: Vehicle[] | string[];
  productViews: number;
  productRating: number;
  productReviews: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductInquiry {
  order: string;
  page: number;
  limit: number;
  productCategory?: ProductCategory;
  search?: string;
  vehicleId?: string;
}
