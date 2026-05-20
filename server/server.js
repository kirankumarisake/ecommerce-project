const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");
const Product = require("./models/Product");



const app = express();
require("dotenv").config();
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Server Running");
});


app.post("/signup", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.send("User Registered");
  } catch (err) {
    res.status(500).send(err);
  }
});
app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  try {

    const user = await User.findOne({
      email,
      password,
    });

    if (user) {
      res.send("Login Successful");
    } else {
      res.send("Invalid Email or Password");
    }

  } catch (err) {
    res.status(500).send(err);
  }

});
app.post("/add-product", async (req, res) => {

  try {

    const product = new Product(req.body);

    await product.save();

    res.send("Product Added Successfully");

  } catch (err) {

    res.status(500).send(err);

  }

});
app.get("/products", async (req, res) => {

  try {

    const products = await Product.find();

    res.json(products);

  } catch (err) {

    res.status(500).send(err);

  }

});
app.listen(5000, () => {
  console.log("Server started on port 5000");
});