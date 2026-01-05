const mongoose=require('mongoose')

const enrollmentModel=mongoose.Schema({
    studentId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'user'
    },
    courseId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'course'
    },
    completedLesson:[{
            lessonIndex:Number,
            completedAt:{
                type:Date,
                default:Date.now
            }
    }],
    progressPercent:{
        type:Number,
        default:0
    }
    ,
    enrolledAt:{
        type:Date,
        default:Date.now
    }
    
})

module.exports=mongoose.model('Enrollment',enrollmentModel)