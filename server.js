const express = require("express");
const PORT = process.env.PORT || 8000;
const sequelize = require("./config/database");
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(express.json());

//versioning
app.use("/api/v1/users", userRoutes);
sequelize.sync()
.then (()=>{
    app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

});