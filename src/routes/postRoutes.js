const express = require('express');
const router = express.Router();
const {
    getPosts,
    getPost,
    createPost,
    updatePost,
    deletePost,
    likePost,
    savePost,
    getMyPosts,
    getTrending
} = require('../controllers/postController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// Multer Setup
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, `post-${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        const filetypes = /jpeg|jpg|png|gif/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb('Error: Images Only!');
        }
    }
});

// Re-route into other resource routers
const commentRouter = require('./commentRoutes');
router.use('/:postId/comments', commentRouter);

router.get('/author/my-posts', protect, authorize('author', 'admin'), getMyPosts);
router.get('/trending', getTrending);

router
    .route('/')
    .get(getPosts)
    .post(protect, authorize('author', 'admin'), upload.array('images', 5), createPost);

router
    .route('/:slug')
    .get(getPost);

router
    .route('/:id')
    .put(protect, authorize('author', 'admin'), updatePost)
    .delete(protect, authorize('author', 'admin'), deletePost);

router.route('/:id/like').put(protect, likePost);
router.route('/:id/save').put(protect, savePost);

module.exports = router;
