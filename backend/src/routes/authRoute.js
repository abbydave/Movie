const { Router } = require("express");


const { signup, login, myProfile } = require("../controllers/authController");
const { isAuthenticated } = require("../middlewares/authMiddleware");

const authRouter = Router()

authRouter.post("/signup", signup);

authRouter.post("/login", login);

authRouter.get("/myProfile", isAuthenticated, myProfile);

module.exports = authRouter;




