import express from 'express'
import { addDepartment, getDepartments, getDepartment, updateDepartment, deleteDepartment } from '../controllers/departmentController.js'
import authMiddlware from '../middleware/authMiddlware.js'

const router = express.Router()


router.get('/' ,authMiddlware,getDepartments)
router.post('/add' ,authMiddlware,addDepartment)
router.get('/:id',authMiddlware,getDepartment)
router.put('/:id',authMiddlware,updateDepartment)
router.delete('/:id',authMiddlware,deleteDepartment)

export default router;