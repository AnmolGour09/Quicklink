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

// Replace lines 16-18 with this:
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
