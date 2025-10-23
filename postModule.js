// postModule.js

import express from 'express';
import postService from '@venkat-clone/post-service';

const router = express.Router();

// Example: Create a new post
router.post('/', async (req, res) => {
  try {
    const post = await postService.createPost(req.body);
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all posts
router.get('/', async (req, res) => {
  try {
    const posts = await postService.getAllPosts();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get a post by id
router.get('/:id', async (req, res) => {
  try {
    const post = await postService.getPostById(parseInt(req.params.id));
    res.json(post);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// Update a post
router.put('/:id', async (req, res) => {
  try {
    const updatedPost = await postService.updatePost(parseInt(req.params.id), req.body);
    res.json(updatedPost);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a post
router.delete('/:id', async (req, res) => {
  try {
    const deletedPost = await postService.deletePost(parseInt(req.params.id));
    res.json({ message: 'Post deleted', post: deletedPost });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

export default router;
