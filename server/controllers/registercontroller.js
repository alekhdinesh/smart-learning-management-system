const userModel=require('../models/user')

const argon=require('argon2')

async function registerUser(req,res){
try{
    const {name,email,password,role}=req.body;
    console.log('email value',email);

    findmail=await userModel.findOne({email})
    if(findmail){
        res.status(401).json("user already exist")
    }

    hashedpassword= await argon.hash(password)

    const userdata=await userModel.create({
        name,
        email,
        password:hashedpassword,
        role
    })
    
    res.status(200).json({
        message:"registratin success",
        userdata:{
            id:userdata._id,
            email:userdata.email,
            role:userdata.role
        }
    })



}
catch(err){
    res.status(500).json(err)
}
}


module.exports={registerUser}