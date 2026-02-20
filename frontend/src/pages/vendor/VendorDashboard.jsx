import { Link } from "react-router-dom";
import ManageProducts from "./pages/vendor/ManageProducts";

<Route
  path="/vendor/products"
  element={
    <ProtectedRoute role="vendor">
      <ManageProducts />
    </ProtectedRoute>
  }
/>

const VendorDashboard = () => {
  return (
    <div>
      <h1>Vendor Dashboard</h1>
      <Link to="/vendor/products">Manage Products</Link>
    </div>
  );
};

export default VendorDashboard;