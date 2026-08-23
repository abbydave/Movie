const {Router} = require("express");
const { isAuthenticated } = require("../middlewares/authMiddleware");
const { addComment, editComment, deleteComment, getSingleComment, getMyComments, getAllComments } = require("../controllers/commentController");



const commentRouter = Router();


commentRouter.post("/reviews/:reviewId/comments", isAuthenticated, addComment)

commentRouter.patch("/comments/:commentId", isAuthenticated, editComment)

commentRouter.delete("/comments/:commentId",isAuthenticated, deleteComment)

commentRouter.get("/comments/:commentId", isAuthenticated, getSingleComment)

commentRouter.get("/movies/:tmdbId/reviews", isAuthenticated, getAllComments);

commentRouter.get("/myComments", isAuthenticated, getMyComments)


module.exports = commentRouter;











module.exports = commentRouter;