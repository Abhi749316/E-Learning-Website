import React, { useEffect, useState } from "react";
import Navbar from "../Pages/Navbar";
import QuizStructure from "./QuizStructure";
import Footer from "../Pages/Footer";

export default function FullstackQuiz() {

const [questions,setQuestions] = useState([])
const [loading,setLoading] = useState(true)

/* LEVEL STATE */
const [level,setLevel] = useState("easy")

useEffect(()=>{

fetch("http://localhost:3000/api/quiz/fullstack")
.then(res=>res.json())
.then(data=>{
setQuestions(data)
setLoading(false)
})
.catch(err=>{
console.log(err)
setLoading(false)
})

},[])

let route="/courses/fullstack"

return(

<>

<Navbar/>

{loading ? (

<h3 className="text-center mt-5">Loading Questions...</h3>

) : (

<QuizStructure
Questions={questions}
path={route}
level={level}
setLevel={setLevel}
/>

)}

<Footer/>

</>

)

}