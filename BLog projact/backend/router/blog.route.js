const express = require("express");
const router = express.Router();
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} = require("../controller/blog.controller.js");
const upload = require("../config/user.config.js");
const { authMiddleware } = require("../middleware/middleWares.js");

// @route POST /api/blogs
// @desc Create a new blog (authenticated)
router.post("/", authMiddleware, upload.single("image"), createBlog);

// @route GET /api/blogs
// @desc Get all blogs (public)
router.get("/", getAllBlogs);

// @route GET /api/blogs/:id
// @desc Get a single blog (public)
router.get("/:id", getBlogById);

// @route PUT /api/blogs/:id
// @desc Update a blog (authenticated, author only)
router.put("/:id", authMiddleware, upload.single("image"), updateBlog);

// @route DELETE /api/blogs/:id
// @desc Delete a blog (authenticated, author only)
router.delete("/:id", authMiddleware, deleteBlog);

module.exports = router;
