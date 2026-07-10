const express = require("express");
const cors = require("cors");
const { redirectUrl } = require("./controllers/urlController");
const urlRoutes = require("./routes/urlRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Add this line
app.get("/", (req, res) => {
    res.send("QuickLink Backend Running 🚀");
});

app.use("/api/url", urlRoutes);

// THIS ROUTE MUST EXIST
app.get("/:shortCode", redirectUrl);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
