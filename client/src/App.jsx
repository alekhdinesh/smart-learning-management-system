import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router'
import Login from './pages/Login'
import Registration from './pages/Registration'
import Home from './pages/Home'
import Createcourse from './pages/instructor/Createcourse'
import Findcreatedcourse from './pages/instructor/Findcreatedcourse'
import Updatecourse from './pages/instructor/Updatecourse'

import Viewallcourse from './pages/student/Viewallcourse'
import Viewmycourse from './pages/student/Viewmycourse'
import Progress from './pages/student/Progress'
import Viewprogress from './pages/student/Viewprogress'
import Layout from './pages/Layout/Layout'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route element={<Layout/>}>
      <Route path='/' element={<Login/>}></Route>
      <Route path='/register' element={<Registration/>}></Route>
      <Route path='/home' element={<Home/>}></Route>
      <Route path='/createcourse' element={<Createcourse/>}></Route>
      <Route path='/findcourse' element={<Findcreatedcourse/>}></Route>
      <Route path='/updatepage/:courseid' element={<Updatecourse/>}></Route>
      
      <Route path='/viewallcourse' element={<Viewallcourse/>}></Route>
      <Route path='/viewmycourse' element={<Viewmycourse/>}></Route>
      <Route path='/progress/:courseId' element={<Progress/>}></Route>
      <Route path='/viewprogress/:courseId' element={<Viewprogress/>}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App