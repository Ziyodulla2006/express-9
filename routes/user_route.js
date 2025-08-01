const express = require("express");
const upload = require("./../config/upload");
const {
  User,
  userValidator,
  userUpdateValidator,
} = require("./../models/user_model");
const auth = require("./../config/auth");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const secretWord = "nimadur";
const api = express.Router();

api.post("/upload", auth, upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).send({ message: "Image required" });
  res.status(200).send({ filename: req.file.filename });
});

api.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).send(users);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

api.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).send({ message: "User not found!" });
    }

    res.status(200).send(user);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).send({ message: "Incorrect ID format!" });
    }
    res.status(500).send({ message: err.message });
  }
});

api.patch("/:id", auth, async (req, res) => {
  try {
    let { value, error } = userUpdateValidator.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const user = await User.findByIdAndUpdate(req.params.id, value, {
      new: true,
    });

    if (!user) {
      return res.status(404).send({ message: "User not found!" });
    }

    res.status(200).send({ message: "User updated successfully.", user });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
});

api.delete("/:id", auth, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).send({ message: "User not found!" });
    }

    res.status(204).send();
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

api.post("/register", async (req, res) => {
  try {
    let { value, error } = userValidator.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const exists = await User.findOne({ name: value.name });
    if (exists) {
      return res.status(409).send({ error: "User already exists" });
    }

    const hash = bcrypt.hashSync(value.password, 10);
    const user = new User({ ...value, password: hash });

    await user.save();

    res.status(201).send({ message: "Registered successfully", user });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

api.post("/login", async (req, res) => {
  try {
    const { name, password } = req.body;
    if (!name || !password) {
      return res.status(400).send({ error: "Name and password required" });
    }

    const user = await User.findOne({ name });
    if (!user) {
      return res.status(401).send({ error: "Login error" });
    }

    const compare = bcrypt.compareSync(password, user.password);
    if (!compare) {
      return res.status(401).send({ error: "Incorrect password" });
    }

    const token = jwt.sign({ id: user._id, name: user.name }, secretWord, {
      expiresIn: "1h",
    });

    res.status(200).send({ message: "Welcome", token, user });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
});

module.exports = api;