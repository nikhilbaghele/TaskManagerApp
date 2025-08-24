const express = require('express')
const {protect, adminOnly} = require('../middlewares/authMiddleware')
const { getDashboardData, getUserDashboardData, getTasks, getTaskById, createTask, updateTask, deleteTask, updateTaskStatus, updateTaskChecklist } = require('../controllers/taskController')

const router = express.Router()

router.get('/dashboard-data', protect, getDashboardData) //Dashboard Data
router.get('/user-dashboard-data', protect, getUserDashboardData) //User Data Dashboard
router.get('/', protect, getTasks) //Get all Tasks(Admin:all, Userr:assigned)
router.get('/:id', protect, getTaskById) //Get task by Id
router.post('/', protect, adminOnly, createTask) //Create a task (Admin only)
router.put('/:id', protect, updateTask) //Update task
router.delete('/:id', protect, adminOnly, deleteTask) //Delete task (admin only)
router.put('/:id/status', protect, updateTaskStatus) //Update Task Status
router.put('/:id/todo', protect, updateTaskChecklist) //Update task checklist

module.exports = router