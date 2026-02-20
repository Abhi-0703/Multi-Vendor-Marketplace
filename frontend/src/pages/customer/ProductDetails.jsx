import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import { addReview, getProductReviews } from "../../services/review.service";
import { AuthContext } from "../../context/AuthContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => {
      setProduct(res.data.data);
    });

    getProductReviews(id).then((res) => {
      setReviews(res.data.data);
    });
  }, [id]);

  const handleReview = async () => {
    await addReview({
      productId: id,
      rating,
      comment
    });

    const updated = await getProductReviews(id);
    setReviews(updated.data.data);
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>${product.price}</p>

      <hr />

      <h3>Reviews</h3>
      {reviews.map((r, i) => (
        <div key={i}>
          <strong>{r.user?.name}</strong>
          <p>⭐ {r.rating}</p>
          <p>{r.comment}</p>
        </div>
      ))}

      {user && (
        <div>
          <h4>Add Review</h4>
          <input
            type="number"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />
          <input
            placeholder="Comment"
            onChange={(e) => setComment(e.target.value)}
          />
          <button onClick={handleReview}>Submit</button>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;