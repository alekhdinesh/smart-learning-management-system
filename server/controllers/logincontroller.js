const userModel=require('../models/user')
const jwt=require('jsonwebtoken')
const argon=require('argon2')
const dotenv=require('dotenv').config()

async function loginform(req,res){
    try{
        const {email,password}=req.body;

        const findmail=await userModel.findOne({email})
        console.log('///',findmail);
        
        if(!findmail){
            res.status(401).json("email not found")
        }
        const ismatch=await argon.verify(findmail.password,password)
        if(!ismatch){
            return res.status(401).json("wrong password")

        }
        const token=jwt.sign({id:findmail._id,role:findmail.role},process.env.seckey,{expiresIn:'1d'});
        console.log('token value',token);
        
        res.status(200).json({
            message:"login successfull",
            token,
            userdetailes:{
                id:findmail._id,
                email:findmail.email,
                role:findmail.role
            }
        })


    }
    catch(err){
            res.status(500).json(err)
    }
}

module.exports={loginform}