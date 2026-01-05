const courseModel=require('../models/course')
const enrollModel=require('../models/enrollment')
const userModel=require('../models/user')

async function enrolldata(req,res){
    try{
              const {id,courseId}=req.params;

              const course=await courseModel.findById(courseId)
              if(!course){
                return res.status(401).json("course not found")
              }

              const alreadyenrolled=await enrollModel.findOne({
                studentId:id,
                courseId
              })
              if(alreadyenrolled){
               return res.status(401).json('alredy enrolled')
              }

              const enroll=await enrollModel.create({
                studentId:id,
                courseId
              })

              res.status(200).json("successfully enrolled")



    }
    catch(err){
        res.status(500).json(err)
    }
  
}


async function viewmycourse(req,res){
    try{
        

        const viewcourse=await enrollModel.find({
            studentId:req.params.id
        }).populate('courseId','title description price')


        res.status(200).json(viewcourse)
    }
    catch(err){
        res.status(500).json(err)
    }
}


async function getstudents(req,res){
  try{
    const courseid=req.params.courseid
    const instructorid=req.params.id

    console.log('courseid',courseid);
    console.log('instructorid',instructorid);
    
    


    const course=await courseModel.find({instructorId:instructorid})
    console.log(course);
    
    const enrolldata= await enrollModel.find({courseId:courseid})
    .populate('studentId','name email')
    console.log(enrolldata);

    res.status(200).json(enrolldata)

    
    
    
    
    
    
  }
  catch(err){
    res.status(500).json(err)
  }
}


module.exports={enrolldata,viewmycourse,getstudents}