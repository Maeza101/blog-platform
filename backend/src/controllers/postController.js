const BlogPost = require('../models/BlogPost');

const getAllPosts = async (_req, res) => {
    try {
        const posts = await BlogPost.find()
            .populate('author', 'username email')
            .sort({ createdAt: -1 });

        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getSinglePost = async (req, res) => {
    try {
        const post = await BlogPost.findById(req.params.id).populate('author', 'username email');

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createPost = async (req, res) => {
    try {
        const { title, subtitle, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({ message: 'Title and content are required' });
        }

        const post = await BlogPost.create({
            title,
            subtitle,
            content,
            imageUrl: req.file?.path || '',
            author: req.user.userId
        });

        const populatedPost = await BlogPost.findById(post._id).populate('author', 'username email');

        res.status(201).json(populatedPost);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updatePost = async (req, res) => {
    try {
        const { title, subtitle, content } = req.body;

        const post = await BlogPost.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        if (post.author.toString() !== req.user.userId) {
            return res.status(403).json({ message: 'You are not allowed to edit this post' });
        }

        post.title = title ?? post.title;
        post.subtitle = subtitle ?? post.subtitle;
        post.content = content ?? post.content;

        if (req.file?.path) {
            post.imageUrl = req.file.path;
        }

        await post.save();

        const updatedPost = await BlogPost.findById(post._id).populate('author', 'username email');

        res.json(updatedPost);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deletePost = async (req, res) => {
    try {
        const post = await BlogPost.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        if (post.author.toString() !== req.user.userId) {
            return res.status(403).json({ message: 'You are not allowed to delete this post' });
        }

        await post.deleteOne();

        res.json({ message: 'Post deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllPosts,
    getSinglePost,
    createPost,
    updatePost,
    deletePost
};