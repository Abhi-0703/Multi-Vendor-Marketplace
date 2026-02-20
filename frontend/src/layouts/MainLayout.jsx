import { Link } from "react-router-dom";

const MainLayout = ({ children }) => {
  return (
    <>
      <nav style={{ padding: "1rem", background: "#1e293b" }}>
        <Link to="/">Marketplace</Link>
        <Link to="/cart" style={{ marginLeft: "1rem" }}>Cart</Link>
      </nav>
      <div style={{ padding: "2rem" }}>{children}</div>
    </>
  );
};

export default MainLayout;