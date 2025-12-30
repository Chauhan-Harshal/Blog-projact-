// Authentication middleware
const authMiddleware = (req, res, next) => {
  const userId = req.cookies.userId;
  if (!userId) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  next();
};

module.exports = { authMiddleware };
