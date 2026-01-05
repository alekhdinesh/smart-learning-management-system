const { registerUser } = require('../controllers/registercontroller')
const router=require('express').Router()


router.post('/registering',registerUser)



module.exports=router

