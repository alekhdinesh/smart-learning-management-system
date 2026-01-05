const { enrolldata, viewmycourse, getstudents } = require('../controllers/enrollmentcontroller')
const { verifyT, studentonly, instructoronly } = require('../middleware/verifyToken')

const router=require('express').Router()



router.post('/enrollcourse/:id/:courseId',verifyT,studentonly,enrolldata)
router.get('/mycourse/:id',verifyT,studentonly,viewmycourse)
router.get('/enrolledstudents/:courseid/:id',verifyT,instructoronly,getstudents)






module.exports=router