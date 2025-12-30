const Blog = require("../model/blog.model.js");
const fs = require("fs");
const path = require("path");

// @desc Create a new blog
// @route POST /api/blogs
exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.cookies.userId;

    if (!userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Please provide title and content" });
    }

    let imagePath = null;
    if (req.file) {
      imagePath = /uploads/;
    }

    const blog = new Blog({
      title,
      content,
      imagePath,
      author: userId,
    });

    await blog.save();
    await blog.populate("author", "name email");

    res.status(201).json({
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all blogs
// @route GET /api/blogs
exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "name email");
    res.json({
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get a single blog by ID
// @route GET /api/blogs/:id
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate(
      "author",
      "name email"
    );

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update a blog
// @route PUT /api/blogs/:id
exports.updateBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.cookies.userId;

    if (!userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    let blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // Check if user is the author
    if (blog.author.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this blog" });
    }

    // Handle image update
    if (req.file) {
      // Delete old image if exists
      if (blog.imagePath) {
        const oldImagePath = path.join(__dirname, "..", blog.imagePath);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      blog.imagePath = /uploads/;
    }

    blog.title = title || blog.title;
    blog.content = content || blog.content;

    await blog.save();
    await blog.populate("author", "name email");

    res.json({
      message: "Blog updated successfully",
      blog,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete a blog
// @route DELETE /api/blogs/:id
exports.deleteBlog = async (req, res) => {
  try {
    const userId = req.cookies.userId;

    if (!userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // Check if user is the author
    if (blog.author.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this blog" });
    }

    // Delete image if exists
    if (blog.imagePath) {
      const imagePath = path.join(__dirname, "..", blog.imagePath);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Blog.findByIdAndDelete(req.params.id);

    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
