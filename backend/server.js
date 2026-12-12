const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authroutes"));
app.use("/api/users", require("./routes/userroutes"));

connectDB()
    .then(() => {
        app.listen(5001, () => {
            console.log("Server running on port 5001");
        });
    })
    .catch((error) => {
        console.log("Database connection failed");
        console.log(error.message);
    });