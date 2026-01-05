import axios from "axios";
import { verify } from "../../verifytoken";


async function createCourse(userid,courses){
        try{
                 const course=await verify.post(`http://localhost:3000/course/create/${userid}`,courses)
                 return course.data

        }
        catch(err){
            console.log(err);
            
        }

   

}










export default {createCourse}