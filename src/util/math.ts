import type { Review } from "../types";

export function Average(reviews: Review[]): number {
  if (reviews.length === 0) return 0;

  return reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
}
