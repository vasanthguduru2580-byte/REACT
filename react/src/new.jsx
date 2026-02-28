import { Route,Routes } from "react-router-dom";
import Home from "./home"
import About from "./About"
import StudentMarks from "./StudentMarks,jsx";
const New = () => {
    return(
        <>
    <Routes>
        <Route path=""element={<Home/>}></Route>
        <Route path="About"element={<About/>}></Route>
        <Route path="*"element={<Error/>}></Route>
        <Route path="signup"element={<signup/>}>
        {/* <Route index element={<Login/>}></Route>*/}
         <Route path="login"element={<login/>}>
         <Route index element={<Register/>}></Route>
         <Route path="register" element={<Register/>}></Route>
         </Route>
         <Route path="contact" element={<contact/>}>
         <Route index element={<help/>}></Route>
         <Route path="help" element={<help/>}></Route>
         <Route path="support" element={<support/>}></Route>
         <Route>
         <Route path="student" element={<student/>}>
         <Route path="studentmarks" element={<StudentMarks/>}></Route>
         <Route path="studentrepot" element={<studentrepot/>}></Route>
 </Route>
    </Routes>
        </>
    )
}
       