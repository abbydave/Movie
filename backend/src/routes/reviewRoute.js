const {Router} = require("express")


const { addReview, editReview, deleteReview, getSingleReview, getAllReviews, getMyReviews } = require("../controllers/reviewController");
const { isAuthenticated } = require("../middlewares/authMiddleware");

const reviewRouter = Router();


reviewRouter.post("/reviews", isAuthenticated, addReview);

reviewRouter.patch("/reviews/:reviewId", isAuthenticated, editReview);

reviewRouter.delete("/reviews/:reviewId", isAuthenticated, deleteReview);

reviewRouter.get("/reviews/:reviewId", isAuthenticated, getSingleReview);

reviewRouter.get("/movies/:tmdbId/reviews", isAuthenticated, getAllReviews);

reviewRouter.get("/myReviews", isAuthenticated, getMyReviews);










module.exports = reviewRouter;