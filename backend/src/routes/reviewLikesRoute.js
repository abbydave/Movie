const {Router} = require("express");
const { isAuthenticated } = require("../middlewares/authMiddleware");
const { likeReview, unlikeReview } = require("../controllers/reviewLikesContoller");

const reviewLikeRouter = Router();

reviewLikeRouter.post("/reviews/:reviewId/like", isAuthenticated, likeReview);

reviewLikeRouter.delete("/reviews/:reviewId/like", isAuthenticated, unlikeReview);




module.exports = reviewLikeRouter;