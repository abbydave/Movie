const jwt = require("jsonwebtoken");

const User = require("../models/User");

exports.isAuthenticated = async (req, res, next) => {
  const authHeader = req.get("Authorization");

  if (!authHeader) {
    return res.status(401).json({
      message: "Add Authorization Header",
      status: 401,
      data: null,
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Add Bearer Token",
      status: 401,
      data: null,
    });
  }

  let decodedToken;

  try {
    decodedToken = jwt.verify(token, process.env.JWT_PRIVATE_KEY);
  } catch(error)
  {
    return res.status(401).json({
      message: "Invalid Bearer Token!",
      status: 401,
      data: null,
    });
  }

  if (!decodedToken) {
    return res.status(401).json({
      message: "Invalid Bearer Token!",
      status: 401,
      data: null,
    });
  }

  const { userId } = decodedToken;
  const user = await User.findById(userId).select("-password");

  if (!user) {
    return res.status(404).json({
      message: "User not found",
      status: 404,
      data: null,
    });
  }

  req.user = user;
  next();
};
