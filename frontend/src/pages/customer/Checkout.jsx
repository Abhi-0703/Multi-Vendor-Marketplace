import { useContext } from "react";
import api from "../../services/api";
import { CartContext } from "../../context/CartContext";

const Checkout = () => {
  const { cart } = useContext(CartContext);

  const handleCheckout = async () => {
    const res = await api.post("/orders/checkout", {
      items: cart,
      totalAmount: cart.reduce((a, b) => a + b.price * b.quantity, 0)
    });

    window.location.href = res.data.data.url;
  };

  return (
    <div>
      <h2>Checkout</h2>
      <button onClick={handleCheckout}>Pay with Stripe</button>
    </div>
  );
};

export default Checkout;