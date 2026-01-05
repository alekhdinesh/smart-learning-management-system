const mongoose=require('mongoose')

const courseModel=mongoose.Schema({
    title:{type:String,required:true},
    description:{type:String,required:true},
    price:{type:Number,default:0},
    instructorId:{type:mongoose.Schema.Types.ObjectId,ref:'user',required:true},
    lesson:[{
        title:String,
        videoUrl:String
    }]
},{timestamps:true})

module.exports=mongoose.model('course',courseModel)