import { useEffect, useState } from "react";
import api from "../../services/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/my").then((res) => {
      setOrders(res.data.data);
    });
  }, []);

  return (
    <div>
      <h2>My Orders</h2>
      {orders.map((o) => (
        <div key={o._id}>
          <p>Total: ${o.totalAmount}</p>
          <p>Status: {o.orderStatus}</p>
          {o.trackingNumber && <p>Tracking: {o.trackingNumber}</p>}
        </div>
      ))}
    </div>
  );
};

export default Orders;