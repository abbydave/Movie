const express =  require("express")
const authRouter = require("./routes/authRoute")
const reviewRouter = require("./routes/reviewRoute")
const reviewLikeRouter = require("./routes/reviewLikesRoute")
const commentRouter = require("./routes/commentRoute")

const app = express()

app.use(express.json())
app.get("/api/hi", (req, res) => {
   return res.status(200).json({
     message: "Hi!",
     status: 200,
     data: null
   })
})


app.use("/api/auth", authRouter, reviewRouter, reviewLikeRouter, commentRouter)

app.use((req, res) => {
   return res.status(404).json({
     message: "Not a valid endpoint",
     status: 404,
     data: null
   })
})

module.exports = app