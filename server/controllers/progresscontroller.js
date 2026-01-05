const enrollModel=require('../models/enrollment')
const courseModel=require('../models/course')


async function completeprogress(req,res){
    try{


        const {lessonIndex}=req.body;
        console.log(lessonIndex);
        

        const enrollment=await enrollModel.findOne({
            studentId:req.params.id,
            courseId:req.params.courseId
        });

        if(!enrollment){
          return  res.status(401).json('not enrolled fr this course')
        }
        console.log('enrollment detailes',enrollment);
        
        const alreadycompleted= enrollment.completedLesson.some(
            l=>l.lessonIndex==lessonIndex
        )

        console.log('already completed',alreadycompleted);
        

        if(alreadycompleted){
          return  res.status(401).json('lesson already completed')
        }

        enrollment.completedLesson.push({lessonIndex})
        console.log('/////',enrollment.completedLesson);
        

        const course= await courseModel.findById(req.params.courseId)
        console.log('course>>>>',course);
        
        const totallesson=course.lesson.length;
        console.log('tttttttt',totallesson);
        

        enrollment.progressPercent=Math.round(
           ( enrollment.completedLesson.length/totallesson)*100
        )
        console.log('>>>',enrollment.progressPercent);
        

        await enrollment.save();



        res.status(200).json({
            completedLesson:enrollment.completedLesson,
            progressPercent:enrollment.progressPercent
        })






    }
    catch(err){
        res.status(500).json(err)
    }
}


async function viewcourseprogress(req,res){
    try{
    const enrollment=await enrollModel.findOne({
        studentId:req.params.id,
        courseId:req.params.courseId
    })

    if(!enrollment){
        res.status(401).json('not enrolled');
    }

    res.status(200).json({
        completedLesson:enrollment.completedLesson,
        progressPercent:enrollment.progressPercent
    })


    }
    catch(err){
        res.status(500).json(err)
    }
}



module.exports={completeprogress,viewcourseprogress}