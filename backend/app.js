const express = require("express");
const cors = require("cors");
const { redirectUrl } = require("./controllers/urlController");
const urlRoutes = require("./routes/urlRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/url", urlRoutes);

// THIS ROUTE MUST EXIST
app.get("/:shortCode", redirectUrl);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});