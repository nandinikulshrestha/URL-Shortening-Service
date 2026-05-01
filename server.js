const express = require("express");
const mongoose = require("mongoose");
const { nanoid } = require("nanoid");

const URL = require("./models/url");

const app = express();
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/urlShortener")
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

const express = require("express");
const app = express();

const urlRoutes = require("./routes/urlRoutes");

app.use(express.json());

// use routes
app.use("/", urlRoutes);

app.listen(3000, () => {
    console.log("Server running");
});
console.log("Testing Git");