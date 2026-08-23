const { Schema, default: mongoose } = require("mongoose");

const commentSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId, // this creates a relationship between this and the user document, hence Ican store the id of the user here
      ref: "User", // basically referring to the user model
      required: true,
    },

    review: {
      type: Schema.Types.ObjectId,
      ref: "Review", // basically referring to the review model
      required: true,
    },

    parentComment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },

    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },

     likeCount: {
      type: Number,
      default: 0,
    },

   replyCount: {
      type: Number,
      default: 0,
    },
  },

  {
    timestamps: true, // so i don't have to manually be updating date at which it was created or updated i.e createdAt/updatedAt
  },
);

module.exports = mongoose.model("Comment", commentSchema);
