const { Router } = require("express");


const { signup, login, myProfile, updateProfile } = require("../controllers/authController");
const { isAuthenticated } = require("../middlewares/authMiddleware");

const authRouter = Router()

authRouter.post("/signup", signup);

authRouter.post("/login", login);

authRouter.get("/myProfile", isAuthenticated, myProfile);

authRouter.patch("/updateProfile", isAuthenticated, updateProfile);

module.exports = authRouter;




