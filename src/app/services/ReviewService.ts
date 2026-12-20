import axios from "axios";
import { serverApi } from "../../lib/config";
import { Review, ReviewInput, ReviewInquiry } from "../../lib/types/review";

class ReviewService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async getReviews(input: ReviewInquiry): Promise<Review[]> {
    try {
      const url = `${this.path}/review/all?productId=${input.productId}&page=${input.page}&limit=${input.limit}`;
      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, getReviews:", err);
      throw err;
    }
  }

  public async createReview(input: ReviewInput): Promise<Review> {
    try {
      const url = this.path + "/review/create";
      const result = await axios.post(url, input, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, createReview:", err);
      throw err;
    }
  }
}

export default ReviewService;
