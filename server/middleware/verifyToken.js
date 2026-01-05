const jwt=require('jsonwebtoken')
const dotenv=require('dotenv').config()

function verifyT(req,res,next){
    try{
        const token=req.headers.token

        if(!token){
            res.status(401).json("no token provided")
        }
        jwt.verify(token,process.env.seckey,(err,data)=>{
            if(err){
                return res.status(404).json('token invalid')
            }
            if(data){
            console.log('data from verify t',data);
            
                req.user=data
                next()
            }
            
           
        })



    }
    catch(err){
        res.status(500).json(err)
    }
}


function instructoronly(req,res,next){
    console.log('roles',req.user.role);
    
    if(req.user.role!=='instructor'){
        return res.status(402).json('only instructor can perform this action')
    }
    next()
}


function studentonly(req,res,next){
    if(req.user.role!=='student')
    {
        return res.status(403).json('only student can enroll in course')
    }
    next()

}


module.exports={verifyT,instructoronly,studentonly}