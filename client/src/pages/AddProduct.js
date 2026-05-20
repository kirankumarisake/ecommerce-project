import { useState } from "react";
import axios from "axios";

function AddProduct() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const addProduct = async () => {

    try {

      await axios.post(
        "http://localhost:5000/add-product",
        {
          name,
          price,
          image,
          description,
          category,
        }
      );

      alert("Product Added");

    } catch (err) {

      alert("Error");

    }

  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>Add Product</h1>

      <input
        type="text"
        placeholder="Product Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Price"
        onChange={(e) => setPrice(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Image URL"
        onChange={(e) => setImage(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Category"
        onChange={(e) => setCategory(e.target.value)}
      />

      <br /><br />

      <button onClick={addProduct}>
        Add Product
      </button>

    </div>
  );
}

export default AddProduct;