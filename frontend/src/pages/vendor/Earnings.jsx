import { useEffect, useState } from "react";
import api from "../../services/api";

const Earnings = () => {
  const [earnings, setEarnings] = useState(0);

  useEffect(() => {
    api.get("/vendors/me").then((res) => {
      setEarnings(res.data.data.totalEarnings);
    });
  }, []);

  return (
    <div>
      <h2>Total Earnings</h2>
      <h1>${earnings}</h1>
    </div>
  );
};

export default Earnings;