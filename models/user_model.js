const mongoose = require("mongoose");
const joi = require("joi");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    unique: true,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
});

const userValidator = joi.object({
  name: joi.string().required(),
  password: joi.string().required(),
  age: joi.number().required().optional()
});


const userUpdateValidator = joi.object({
  name: joi.string().optional(),
  password: joi.string().optional(),
  age: joi.number().optional(),
}).min(1);

const User = mongoose.model("User", UserSchema);


module.exports = { User, userValidator, userUpdateValidator };