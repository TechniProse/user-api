const express = require("express");
require('dotenv').config();
const sequelize = require("./config/database")
const User = require("./models/user")
const userRoutes = require("./routes/userRoutes");

const app = express();

const PORT = process.env.PORT || 8000;
app.use(express.json());
app.use("/api/v1/users", userRoutes);

// Test route
app.get("/", (req, res) => res.send("API is running..."));

// Sync DB
sequelize.sync({ force: false })  // force: true will DROP tables!
  .then(() => {
    console.log("Database synced...")
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
})
  .catch(err => console.error("Sync error: " + err));

