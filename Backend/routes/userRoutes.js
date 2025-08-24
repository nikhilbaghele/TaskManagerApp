const express = require('express')
const { protect, adminOnly } = require('../middlewares/authMiddleware')
const { getUsers, getUserById, deleteUser } = require('../controllers/userController')

const router = express.Router()

//User management routes
router.get('/', protect, adminOnly, getUsers) //Get all users {Admin Only}
router.get('/:id', protect, getUserById) //Get specific user

module.exports = router