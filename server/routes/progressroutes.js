const { completeprogress, viewcourseprogress } = require('../controllers/progresscontroller')
const { verifyT, studentonly } = require('../middleware/verifyToken')


const router=require('express').Router()


router.post('/complete/:id/:courseId',verifyT,studentonly,completeprogress)
router.get('/viewprogress/:id/:courseId',verifyT,studentonly,viewcourseprogress)




module.exports=router