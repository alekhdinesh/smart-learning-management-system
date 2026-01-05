const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
const dotenv=require('dotenv').config()
const regRouter=require('./routes/registration')
const loginRouter=require('./routes/login')
const courseRouter=require('./routes/courserouter')
const enrollRouter=require('./routes/enrollmentrouter')
const progressRouter=require('./routes/progressroutes')



const app=express()

mongoose.connect(process.env.monUrl)
.then(()=>console.log('database connected')
)
.catch((err)=>console.log(err)
)

app.use(express.json())

app.use(cors())


app.use('/reg',regRouter)
app.use('/login',loginRouter)
app.use('/course',courseRouter)
app.use('/enroll',enrollRouter)
app.use('/progress',progressRouter)



app.listen(3000,()=>{
    console.log('server running....');
    
})

