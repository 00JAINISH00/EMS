import express from 'express'
import { addEmployee , upload , getEmployee , getEmployeeById, updateEmployee } from '../controllers/employeeController.js'
import authMiddlware from '../middleware/authMiddlware.js'

const router = express.Router()


router.get('/' ,authMiddlware,getEmployee)
router.post('/add' ,authMiddlware,upload.single('image'),addEmployee)
router.get('/:id',authMiddlware,getEmployeeById)
router.put('/:id',authMiddlware,updateEmployee)
//router.delete('/:id',authMiddlware,deleteDepartment)

export default router;