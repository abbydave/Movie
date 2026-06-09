require("dotenv/config");

const { default: mongoose } = require("mongoose");
const app = require("./app");
const connectDB = require("./config/db");


app.listen(3000, async () => {
    await connectDB()
    console.log("App is running on http://localhost:3000");
})
