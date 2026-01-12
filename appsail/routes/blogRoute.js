const express = require('express');
const router = express.Router();
const blogcontroller = require('../controllers/blogController');


/**
 * @swagger
 * components:
 *   schemas:
 *     Blog:
 *       type: object
 *       required:
 *         - blogName
 *         - description
 *         - ingredients
 *         - steps
 *         - servings
 *         - totaltime
 *         - cuisine
 *       properties:
 *         blogId:
 *           type: string
 *           example: "9c88e4a1-3c39-4c2f-9f3c-4fa5f2cb7d4a"
 *         blogName:
 *           type: string
 *           example: "Chicken Chettinad"
 *         description:
 *           type: string
 *           example: "A fiery and aromatic chicken curry..."
 *         ingredients:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: number
 *                 example: 1
 *               blogName:
 *                 type: string
 *                 example: "chicken"
 *               quantity:
 *                 type: string
 *                 example: "1 lb"
 *         steps:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - "Dry roast spices"
 *             - "Cook chicken"
 *         servings:
 *           type: number
 *           example: 4
 *         totaltime:
 *           type: string
 *           example: "40 minutes"
 *         cuisine:
 *           type: string
 *           example: "Tamil Nadu"
 */

/**
 * @swagger
 * /api/blogs:
 *   post:
 *     summary: Create a new blog
 *     tags: [Blogs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Blog'
 *     responses:
 *       201:
 *         description: Blog created successfully
 *       400:
 *         description: Bad request
 */
router.post('/', blogcontroller.blogCreate);
/**
 * @swagger
 * /api/blogs:
 *   get:
 *     summary: Get all blogs
 *     tags: [Blogs]
 *     responses:
 *       200:
 *         description: List of blogs
 */
router.get('/', blogcontroller.getAllBlogs);
/**
 * @swagger
 * /api/blogs/{id}:
 *   get:
 *     summary: Get blog by UUID
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         blogName: id
 *         required: true
 *         schema:
 *           type: string
 *         example: "9c88e4a1-3c39-4c2f-9f3c-4fa5f2cb7d4a"
 *     responses:
 *       200:
 *         description: Blog found
 *       404:
 *         description: Blog not found
 */
router.get('/:id', blogcontroller.getBlogById);
/**
 * @swagger
 * /api/blogs/{id}:
 *   put:
 *     summary: Update blog by UUID
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         blogName: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Blog'
 *     responses:
 *       200:
 *         description: Blog updated
 *       404:
 *         description: Blog not found
 */
router.put('/:id',blogcontroller.updateBlog);
/**
 * @swagger
 * /api/blogs/{id}:
 *   delete:
 *     summary: Delete blog by UUID
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         blogName: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Blog deleted
 *       404:
 *         description: Blog not found
 */
router.delete('/:id', blogcontroller.deleteBlog);

module.exports = router;