import React, { useEffect, useState } from "react";
import { Box, Button, Rating, Stack } from "@mui/material";
import { Review, ReviewInquiry } from "../../../lib/types/review";
import { Messages, serverApi } from "../../../lib/config";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import ReviewService from "../../services/ReviewService";

interface ReviewsProps {
  productId: string;
  rating: number;
  count: number;
  reloadProduct: () => void;
}

export default function Reviews(props: ReviewsProps) {
  const { productId, rating, count, reloadProduct } = props;
  const { authMember } = useGlobals();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewInquiry, setReviewInquiry] = useState<ReviewInquiry>({
    productId: productId,
    page: 1,
    limit: 5,
  });
  const [rebuild, setRebuild] = useState<Date>(new Date());
  const [reviewRating, setReviewRating] = useState<number | null>(5);
  const [reviewContent, setReviewContent] = useState<string>("");

  useEffect(() => {
    const review = new ReviewService();
    review
      .getReviews(reviewInquiry)
      .then((data) => setReviews(data))
      .catch((err) => console.log(err));
  }, [reviewInquiry, rebuild]);

  /** HANDLERS **/
  const moreReviewsHandler = () => {
    setReviewInquiry({ ...reviewInquiry, limit: reviewInquiry.limit + 5 });
  };

  const createReviewHandler = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (!reviewRating) throw new Error(Messages.error3);

      const review = new ReviewService();
      await review.createReview({
        productId: productId,
        reviewRating: reviewRating,
        reviewContent: reviewContent,
      });

      setReviewContent("");
      setReviewRating(5);
      setRebuild(new Date());
      reloadProduct();
      sweetTopSmallSuccessAlert("Thank you for your review!", 1500);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Stack className="reviews-frame">
      <Stack className="review-summary">
        <Box className="summary-number">{rating.toFixed(1)}</Box>
        <Box>
          <Rating value={rating} precision={0.5} readOnly />
          <Box className="summary-text">Based on {count} reviews</Box>
        </Box>
      </Stack>

      {authMember && (
        <Stack className="review-form">
          <Stack className="review-form-head">
            <span>Your rating</span>
            <Rating
              value={reviewRating}
              onChange={(e, value) => setReviewRating(value)}
            />
          </Stack>
          <textarea
            className="spec-textarea"
            placeholder="Write about this part..."
            maxLength={1000}
            value={reviewContent}
            onChange={(e) => setReviewContent(e.target.value)}
          />
          <Box className="review-form-bottom">
            <span>Only customers who received this part can write a review.</span>
            <Button variant="contained" onClick={createReviewHandler}>
              Send review
            </Button>
          </Box>
        </Stack>
      )}

      <Stack className="review-list">
        {reviews.length !== 0 ? (
          reviews.map((review: Review) => {
            const imagePath = review.memberData?.memberImage
              ? `${serverApi}/${review.memberData.memberImage}`
              : "/icons/default-user.svg";
            return (
              <Stack key={review._id} className="review-box">
                <Stack className="review-head">
                  <img src={imagePath} alt="" />
                  <Box>
                    <Box className="review-nick">
                      {review.memberData?.memberNick ?? "Deleted user"}
                    </Box>
                    <Box className="review-date">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </Box>
                  </Box>
                  <Rating value={review.reviewRating} size="small" readOnly />
                </Stack>
                {review.reviewContent && (
                  <Box className="review-content">{review.reviewContent}</Box>
                )}
              </Stack>
            );
          })
        ) : (
          <Box className="no-data">No reviews yet!</Box>
        )}
      </Stack>

      {reviews.length === reviewInquiry.limit && (
        <Box className="more-reviews">
          <Button variant="outlined" onClick={moreReviewsHandler}>
            More reviews
          </Button>
        </Box>
      )}
    </Stack>
  );
}
