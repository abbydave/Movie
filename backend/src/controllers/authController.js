const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

exports.signup = async (req, res) => {
  const { email, username, password: unhashed, bio } = req.body;

  if (!email || !username || !unhashed) {
    return res.status(422).json({
      message: "All input field is required",
      status: 422,
      data: null,
    });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({
      message: "User already exist, kindly login",
      status: 409,
      data: null,
    });
  }

  const isUnavailable = await User.findOne({ username });
  if (isUnavailable) {
    return res.status(409).json({
      message: "Username is already chosen",
      status: 409,
      data: null,
    });
  }

  const password = await bcrypt.hash(unhashed, 10);

  const user = await User.create({
    username,
    email,
    password,
  });

  const token = jwt.sign({ userId: user.id }, process.env.JWT_PRIVATE_KEY, {
    expiresIn: "30d",
  });

  res.status(201).json({
    message: "User Succefully created",
    status: 201,
    data: { token },
  });
};

exports.login = async (req, res) => {
  const { email, password, bio} = req.body;

  if (!email || !password) {
    return res.status(422).json({
      message: "All input field is required",
      status: 422,
      data: null,
    });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({
      message: "Email and password does not match",
      status: 401,
      data: null,
    });
  }

  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    return res.status(401).json({
      message: "Email and password does not match",
      status: 401,
      data: null,
    });
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_PRIVATE_KEY, {
    expiresIn: "30d",
  });

  res.status(201).json({
    message: "User Succefully signed in",
    status: 201,
    data: { token },
  });
};

exports.myProfile = (req, res) => {
  const user = req.user;

  res.status(200).json({
    message: "User Found",
    status: 200,
    data: { username: user.username, email: user.email },
  });
};

exports.updateProfile = async (req, res) => {
  // const { username, bio, avatar } = req.body;
  const username = req.body.username?.trim();
  const bio = req.body.bio?.trim();
  const {  avatar } = req.body;


  if (!username && !bio && !avatar) {
    return res.status(400).json({
      message: "Kindly select a field to update",
      status: 400,
      data: null,
    });
  }

  const user = req.user;

   if (username && username !== req.user.username) {
    const usernameUnavailable = await User.findOne({
    username,
    _id: { $ne: req.user._id },
  }); // find username except the one that is not for the current user

  if (usernameUnavailable) {
    return res.status(409).json({
      message: "Username already taken, please try a different username",
      status: 409,
      data: null,
    });
  }
   user.username = username;

   }
  

  if (bio) user.bio = bio;
  if (avatar) user.avatar = avatar;
  await user.save();

  return res.status(200).json({
    message: "Profile successfully updated",
    status: 200,
    data: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      avatar: user.avatar,
    },
  });
};
