
const jwt = require("jsonwebtoken");

exports.authMiddleware = (req, res, next) => {

  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ msg: "No token" });
  }

  try {
    const verified= jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified
    next();

  } catch (error) {
    res.status(400).json({ msg: "Token not valid" });
  }
};