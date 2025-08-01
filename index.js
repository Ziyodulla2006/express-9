const express = require("express");
const cors = require("cors");
const CategoryRoute = require("./routes/category_route");
const ProductRoute = require("./routes/product_route");
const api = require("./routes/user_route");
const connectdb = require("./config/connectdb");

const server = express();
server.use(cors());
server.use(express.json());

connectdb

server.use("/category", CategoryRoute);
server.use("/product", ProductRoute);
server.use("/users", api);

server.use("/files", express.static(__dirname + "/uploads"));

server.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});