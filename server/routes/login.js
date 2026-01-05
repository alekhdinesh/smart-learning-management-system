const { loginform } = require('../controllers/logincontroller')
const { verifyT } = require('../middleware/verifyToken')

const router=require('express').Router()



router.post('/logdata', loginform)







module.exports=router