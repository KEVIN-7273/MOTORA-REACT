import React from "react";
import { Box, Rating, Stack } from "@mui/material";

const reviews = [
  { nick: "minsu", rating: 5, content: "Perfect fit for my Sonata. Very quiet.", date: "2026-12-10" },
  { nick: "jihoon", rating: 4, content: "Good quality, fast delivery.", date: "2026-12-08" },
];

export default function Reviews() {
  return (
    <Stack className="reviews-frame">
      <Box className="category-title">Reviews</Box>
      <Stack className="review-list">
        {reviews.map((review) => (
          <Stack key={review.nick} className="review-box">
            <Stack className="review-head">
              <img src="/icons/default-user.svg" alt={review.nick} />
              <Box>
                <Box className="review-nick">{review.nick}</Box>
                <Box className="review-date">{review.date}</Box>
              </Box>
              <Rating value={review.rating} size="small" readOnly />
            </Stack>
            <Box className="review-content">{review.content}</Box>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
}
