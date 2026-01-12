const Blog = require('../models/blogModel');

const blogCreate = async (req, res) =>{
    try {
        const newBlog = new Blog(req.body);
        const savedBlog = await newBlog.save();
        // Make sure blogId is included in response
        res.status(201).json({ 
        success: true, 
        data: savedBlog,
        message: "Blog created successfully" 
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
}

const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: blogs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

const getBlogById = async (req, res) => {
    try {
        const data = await Blog.findOne({blogId: req.params.id})

        if(!data){
            return res.status(404).json({ success: false, message: "Blog not found"});
        }
        return res.status(200).json({
            success: true,
            data,
            message: "blog find by id successfully"
        })

    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

const updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        
        const updatedBlog = await Blog.findOneAndUpdate(
        { blogId: id },
        req.body,
        { new: true, runValidators: true }
        );

        if (!updatedBlog) {
        return res.status(404).json({ 
            success: false, 
            message: "Blog not found" 
        });
        }

        // Make sure blogId is included in response
        res.status(200).json({ 
        success: true, 
        data: updatedBlog,
        message: "Blog updated successfully" 
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
}

const deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;
        
        const deletedBlog = await Blog.findOneAndDelete({ blogId: id });

        if (!deletedBlog) {
        return res.status(404).json({ 
            success: false, 
            message: "Blog not found" 
        });
        }

        res.status(200).json({ 
        success: true, 
        message: "Blog deleted successfully",
        data: deletedBlog
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

module.exports = {
    blogCreate,
    getAllBlogs,
    getBlogById,
    updateBlog,
    deleteBlog,
}