import { Link } from "react-router-dom";

function Navbar() {

  return (

    <div
      style={{
        backgroundColor: "black",
        padding: "20px",
      }}
    >

      <Link
        to="/"
        style={{
          color: "white",
          marginRight: "20px",
          textDecoration: "none",
        }}
      >
        Home
      </Link>

      <Link
        to="/add-product"
        style={{
          color: "white",
          textDecoration: "none",
        }}
      >
        Add Product
      </Link>

    </div>

  );

}

export default Navbar;