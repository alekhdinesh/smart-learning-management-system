const courseModel=require('../models/course')
const enrollModel=require('../models/enrollment')


async function createcourse(req,res){
    try{
        console.log('token getting :',req.headers.token);
        
        const course=await courseModel.create({
            ...req.body,
            instructorId:req.params.id
        })
        res.status(200).json(course)



    }
    catch(err){
        res.status(500).json(err)
    }
}

async function courseget(req,res) {

    try{
        const course=await courseModel.find().populate(
            'instructorId','name email'
        );
        res.status(200).json(course)
    }
    catch(err){
        res.status(500).json(err)
    }
}


async function updatecourse(req,res){
    try{
        const course=await courseModel.findOneAndUpdate({
            instructorId:req.params.id,
            _id:req.params.courseid
        },req.body,{new:true})

        if(!course){
            res.status(403).json("course not found")
        }
        res.status(200).json(course)
    }
    catch(err){
        res.status(500).json(err)

    }
}

async function deletecourse(req,res){
    try{

        const course=await courseModel.findOneAndDelete({
            _id:req.params.courseid,
            instructorId:req.params.id

        })

        const enrollment=await enrollModel.findOneAndDelete({
            courseId:req.params.courseid
        })

        if(!course){
            res.status(403).status('course not found')
        }
        res.status(200).json(course)


    }
    catch(err){
        res.status(500).status(err)
    }
}

async function getcreatedcourse(req,res){

    try{
        console.log('hello');
        

        const createdcourse=await courseModel.find({instructorId:req.params.id}).
        populate("_id","title description price")
        console.log('>>createdcourse',createdcourse);
        

    res.status(200).json(createdcourse)
    }
    catch(err){
        res.status(500).json(err)
    }
    
}


async function getenrolledcourse(req,res){
    try{
        const course=await enrollModel.find({studentId:req.params.id})
        .populate('courseId','title description price lesson')

        console.log('coursedata',course);
        if(!course){
            return res.status(401).json('no course found')
        }

        res.status(200).json(course)
        



    }
    catch(err){
        res.status(501).json(err)
    }
}


module.exports={createcourse,courseget,updatecourse,deletecourse,getcreatedcourse,getenrolledcourse}