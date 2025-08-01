const mongoose = require("mongoose");
function connectdb() {
mongoose
  .connect("mongodb+srv://ziyobekxasanov06:3OrnK7bqrYdHN2Kk@cluster0.cfgwdbq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.log(err));
}

module.exports = connectdb();