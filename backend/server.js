const express = require("express");
const connectDB = require("./config/db");

const app = express();
app.use(express.json());

const userRoutes = require("./routes/userRoutes");
const bookRoutes = require("./routes/bookRoutes");

connectDB();

app.use("/users", userRoutes);
app.use("/books", bookRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});