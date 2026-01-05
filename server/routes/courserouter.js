const { createcourse, courseget, updatecourse, deletecourse, getcreatedcourse, getenrolledcourse} = require('../controllers/coursecontroller')
const { verifyT, instructoronly, studentonly } = require('../middleware/verifyToken')
const { route } = require('./login')

const router=require('express').Router()


router.post('/create/:id',verifyT,instructoronly,createcourse)
router.get('/getcreated/:id',verifyT,instructoronly,getcreatedcourse)
router.get('/getenrolledcourse/:id',verifyT,studentonly,getenrolledcourse)

router.get('/getcourse',courseget)
router.put('/update/:id/:courseid',verifyT,instructoronly,updatecourse)
router.delete('/delete/:id/:courseid',verifyT,deletecourse)







module.exports=router