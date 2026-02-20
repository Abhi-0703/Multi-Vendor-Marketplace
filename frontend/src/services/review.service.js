import api from "./api";

export const addReview = (data) => {
  return api.post("/reviews", data);
};

export const getProductReviews = (productId) => {
  return api.get(`/reviews/product/${productId}`);
};