import { useEffect, useState } from "react";
import axios from "axios";

function Products() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetchProducts();

  }, []);

  const fetchProducts = async () => {

    const res = await axios.get(
      "http://localhost:5000/products"
    );

    setProducts(res.data);

  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>All Products</h1>

      {
        products.map((item, index) => (

          <div
            key={index}
            style={{
              border: "1px solid black",
              margin: "20px",
              padding: "20px",
            }}
          >

            <img
              src={item.image}
              alt=""
              width="200"
            />

            <h2>{item.name}</h2>

            <h3>₹ {item.price}</h3>

            <p>{item.description}</p>

            <h4>{item.category}</h4>

          </div>

        ))
      }

    </div>
  );
}

export default Products;