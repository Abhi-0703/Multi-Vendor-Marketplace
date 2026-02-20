import { Routes, Route } from "react-router-dom";
import Home from "./pages/customer/Home";
import ProductDetails from "./pages/customer/ProductDetails";
import MainLayout from "./layouts/MainLayout";
import Login from "./pages/auth/Login";
import ProtectedRoute from "./layouts/ProtectedRoute";
import VendorDashboard from "./pages/vendor/VendorDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { Toaster } from "react-hot-toast";
import Checkout from "./pages/customer/Checkout";


function App() {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/product/:id" element={<MainLayout><ProductDetails /></MainLayout>} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout" element={<Checkout />} />

        <Route
          path="/vendor"
          element={
            <ProtectedRoute role="vendor">
              <VendorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;