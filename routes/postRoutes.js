const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

// 게시글 목록 조회
router.get('/', postController.getPosts);

// 게시글 상세 조회
router.get('/:id', postController.getPost);

// 게시글 작성
router.post('/', postController.createPost);

// 게시글 수정
router.put('/:id', postController.updatePost);

// 게시글 삭제
router.delete('/:id', postController.deletePost);

module.exports = router;

