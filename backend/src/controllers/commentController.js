const Comment = require("../models/Comment");
const Review = require("../models/Review");

exports.addComment = async (req, res) => {
  const { reviewId } = req.params;
  const content = req.body.content?.trim();
  const { parentCommentId } = req.body;

  const review = await Review.findById(reviewId);

  if (!review) {
    return res.status(404).json({
      message: "Review not found",
      status: 404,
      data: null,
    });
  }

  if(!content) {
    return res.status(422).json({
      message: "No content added",
      status: 422,
      data: null,
    });
  }

  if (!parentCommentId) {
    const comment = await Comment.create({
      user: req.user._id,
      review: reviewId,
      content: content,
    });

    review.commentCount++;

    await review.save();

    return res.status(201).json({
      message: "Comment Succefully added",
      status: 201,
      data: {
        reviewId: review._id,
         comment: comment._id,
        content: comment.content,
        createdAt: comment.createdAt,
      },
    });
  }

  const parentComment = await Comment.findById(parentCommentId);

  if (!parentComment) {
    return res.status(404).json({
      message: "Parent Comment not found",
      status: 404,
      data: null,
    });
  }

  if(!parentComment.review.equals(reviewId)) {
     return res.status(422).json({
      message: "Review and comment does not match",
      status: 422,
      data: null, 
    });
  }

  const comment = await Comment.create({
    user: req.user._id,
    review: reviewId,
    content: content,
    parentComment: parentCommentId,
  });

  parentComment.replyCount++;
  await parentComment.save();
  review.commentCount++;
  await review.save();

  return res.status(201).json({
    message: "Reply Succefully added",
    status: 201,
    data: {
      reviewId: review._id,
      review: review.content,
      parentComment: parentComment.content,
      commentId: comment._id,
      content: comment.content,
      createdAt: comment.createdAt,
    },
  });
};


exports.editComment = async (req, res) => {
  const { commentId } = req.params;
  const content = req.body.content?.trim();

  if (!content) {
    return res.status(400).json({
      message: "No content found",
      status: 400,
      data: null,
    });
  }

  const comment = await Comment.findOne({
    _id: commentId,
    user: req.user._id,
  });

  if (!comment) {
    return res.status(404).json({
      message: "Comment not found",
      status: 404,
      data: null,
    });
  }

  if (content) comment.content = content;

  comment.edited = true;
  
  await comment.save();

  return res.status(200).json({
    message: "Comment successfully updated",
    status: 200,
    data: {
      commentId: comment._id,
      content: comment.content,
      updatedAt: comment.updatedAt,
    },
  });
};

exports.deleteComment = async (req, res) => {};

exports.getSingleComment = async (req, res) => {};

exports.getAllComments = async (req, res) => {};

exports.getMyComments = async (req, res) => {};
