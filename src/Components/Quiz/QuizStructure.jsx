import React,{useState} from "react";
import "/src/assets/css/quiz.css";
import Showresult from "./Showresult";
import {useAuth0} from "@auth0/auth0-react";

export default function QuizStructure({Questions,path,level,setLevel}){

const [currQues,setCurrQues] = useState(0)
const [ans,setAns] = useState("")
const [score,setScore] = useState(0)
const [showResult,setShowResult] = useState(false)

const {user} = useAuth0()

if(!Questions || Questions.length === 0){
return <h3 className="text-center mt-5">No Questions Found</h3>
}

/* LEVEL QUESTIONS */

let levelQuestions = []

if(level === "easy"){
levelQuestions = Questions.slice(0,10)
}

if(level === "medium"){
levelQuestions = Questions.slice(10,20)
}

if(level === "hard"){
levelQuestions = Questions.slice(20,30)
}

/* NEXT BUTTON */

const nextHandle = ()=>{

if(ans===""){
alert("Please select option")
return
}

let newScore = score

if(ans === levelQuestions[currQues].correctAnswer){
newScore = score + 1
setScore(newScore)
}

if(currQues === levelQuestions.length-1){

const percent = Math.round((newScore / levelQuestions.length) * 100)

if(percent < 60){
alert("Level Failed. Try Again")
resetAll()
return
}

if(level === "easy"){
alert("Easy Passed → Medium Level Starting")
setLevel("medium")
resetAll()
return
}

if(level === "medium"){
alert("Medium Passed → Hard Level Starting")
setLevel("hard")
resetAll()
return
}

setShowResult(true)
return
}

setCurrQues(currQues+1)
setAns("")

}

/* PREVIOUS */

const prevHandle = ()=>{

if(currQues>0){
setCurrQues(currQues-1)
}

}

/* RESET */

const resetAll = ()=>{

setCurrQues(0)
setAns("")
setScore(0)
setShowResult(false)

}

/* RESULT PAGE */

if(showResult){

return(

<div className="Quiz m-5">

<Showresult
result={score}
total={levelQuestions.length}
tryAgain={resetAll}
path={path}
exam={path.split("/").pop().toUpperCase()}
/>

</div>

)

}

return(

<div className="quiz-wrapper">

<div className="quiz-left">

<div className="quiz-card">

{/* HEADER */}

<div className="quiz-header">

<div className="quiz-level">
{level.toUpperCase()} LEVEL
</div>

<div className="quiz-question-no">
Question {currQues+1}/{levelQuestions.length}
</div>

</div>

{/* QUESTION */}

<div className="question-text">
{levelQuestions[currQues]?.question}
</div>

{/* OPTIONS */}

<div className="options">

{levelQuestions[currQues]?.options?.map((el,i)=>(

<label key={i} className="option-item">

<input
type="radio"
name="option"
value={el}
checked={ans===el}
onChange={(e)=>setAns(e.target.value)}
/>

{" "+el}

</label>

))}

</div>

{/* BUTTONS */}

<div className="quiz-buttons">

<button
className="btn btn-secondary"
onClick={prevHandle}
>
Previous
</button>

<button
className="btn btn-primary"
onClick={nextHandle}
>
{currQues === levelQuestions.length-1 ? "Submit":"Next"}
</button>

</div>

</div>

</div>

{/* RIGHT SIDE QUESTION PALETTE */}

<div className="quiz-right">

<h5>Questions</h5>

<div className="palette">

{levelQuestions.map((q,i)=>(

<button
key={i}
className={`palette-btn ${i===currQues ? "active":""}`}
onClick={()=>setCurrQues(i)}
>
{i+1}
</button>

))}

</div>

</div>

</div>

)

}