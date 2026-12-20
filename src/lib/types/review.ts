export interface Review {
  _id: string;
  reviewRating: number;
  reviewContent?: string;
  memberId: string;
  productId: string;
  createdAt: Date;
  updatedAt: Date;
  /** from aggregation **/
  memberData?: {
    memberNick: string;
    memberImage?: string;
  };
}

export interface ReviewInput {
  productId: string;
  reviewRating: number;
  reviewContent?: string;
}

export interface ReviewInquiry {
  productId: string;
  page: number;
  limit: number;
}
