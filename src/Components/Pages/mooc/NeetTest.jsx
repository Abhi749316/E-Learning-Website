import { useEffect, useState } from "react";
import MoocResult from "./MoocResult";
import Calculator from "./Calculator";
import { useNavigate } from "react-router-dom";

export default function NeetTest(){

const navigate = useNavigate();

const [questions,setQuestions] = useState([]);
const [current,setCurrent] = useState(0);
const [selected,setSelected] = useState("");
const [answers,setAnswers] = useState({});
const [visited,setVisited] = useState({});
const [review,setReview] = useState({});
const [finish,setFinish] = useState(false);
const [score,setScore] = useState(0);
const [time,setTime] = useState(1800);
const [timeSpent, setTimeSpent] = useState(0);
/* ================= 🔒 PROTECTION ================= */

useEffect(()=>{

const token = localStorage.getItem("token");

if(!token){
alert("Please login first ❌");
navigate("/login");
return;
}

},[])

/* ================= FETCH QUESTIONS ================= */

useEffect(()=>{

const token = localStorage.getItem("token");

fetch("http://localhost:3000/api/mooc/NEET",{
headers:{
Authorization: token
}
})
.then(res=>{

if(res.status === 401){
localStorage.removeItem("token");
navigate("/login");
}

return res.json();

})
.then(data=>{
setQuestions(data)
})

},[])

/* ================= TIMER ================= */

useEffect(()=>{

const timer=setInterval(()=>{

setTime(prev=>{

if(prev<=0){
submitTest()
return 0
}

return prev-1

})
setTime(prev => {
  if(prev <= 0){
    submitTest()
    return 0
  }

  setTimeSpent(t => t + 1);   // 👈 ADD THIS

  return prev - 1
})

},1000)

return ()=>clearInterval(timer)

},[])

/* ================= LOGIC ================= */

const handleSelect=(value)=>{

setSelected(value)

setAnswers({
...answers,
[current]:value
})

}

const nextQuestion=()=>{

setVisited({...visited,[current]:true})

if(current+1<questions.length){

setCurrent(current+1)
setSelected(answers[current+1] || "")

}

}

const prevQuestion=()=>{

if(current>0){

setCurrent(current-1)
setSelected(answers[current-1] || "")

}

}

const markReview=()=>{

setReview({
...review,
[current]:true
})

}

const submitTest=()=>{

let newScore=0

questions.forEach((q,i)=>{

if(answers[i]===q.answer){
newScore++
}

})

setScore(newScore)
setFinish(true)

}

if(!questions.length) return <h2>Loading...</h2>

if(finish){
return <MoocResult 
score={score} 
total={questions.length} 
exam="NEET"
timeSpent={timeSpent}
/>
}

const q=questions[current]

const minutes=Math.floor(time/60)
const seconds=time%60

const progress=((current+1)/questions.length)*100

return(

<div className="exam-layout">

<style>

{`
body{
font-family:Arial;
background:#f4f6fb;
margin:0;
}

.exam-layout{
display:flex;
gap:100px;
padding:60px;
\
}

.question-panel{
width:40%;
background:white;
padding:20px;
border-radius:10px;
box-shadow:0 4px 12px rgba(0,0,0,0.1);
}

.question-panel h2{
font-size:20px;
margin-bottom:15px;
max-width:500px;
line-height:1.6;
word-wrap:break-word;
}

.top-bar{
display:flex;
justify-content:space-between;
margin-bottom:20px;
font-weight:bold;
}

.timer{
color:red;
}

.progress-bar{
width:100%;
height:10px;
background:#e0e0e0;
border-radius:20px;
margin:15px 0 25px 0;
overflow:hidden;
}

.progress{
height:100%;
background:linear-gradient(90deg,#0d47a1,#42a5f5);
}

.option{
display:block;
padding:14px;
border:1px solid #ddd;
margin-bottom:10px;
border-radius:6px;
cursor:pointer;
}

.option:hover{
background:#f0f6ff;
}

.buttons{
display:flex;
gap:10px;
margin-top:20px;
}

.buttons button{
padding:5px 10px;
border:none;
background:#0d47a1;
color:white;
border-radius:5px;
cursor:pointer;
}

.palette{
width:300px;
background:white;
padding:30px;
border-radius:10px;
box-shadow:0 5px 15px rgba(0,0,0,0.1);
}

.palette-grid{
display:grid;
grid-template-columns:repeat(5,40px);
gap:10px;
margin-top:50px;
}

.box{
width:40px;
height:40px;
display:flex;
align-items:center;
justify-content:center;
border-radius:5px;
cursor:pointer;
font-weight:bold;
}

.answered{
background:#4caf50;
color:white;
}

.not-answered{
background:#f44336;
color:white;
}

.not-visited{
background:#e0e0e0;
}

.review{
background:#9c27b0;
color:white;
}
`}

</style>

<div className="question-panel">

<div className="top-bar">
<span>Question {current+1}/{questions.length}</span>

<span className="timer">
⏱ {minutes}:{seconds<10?"0"+seconds:seconds}
</span>
</div>

<div className="progress-bar">
<div className="progress" style={{width:`${progress}%`}}></div>
</div>

<h2>Q{current + 1}. {q.question}</h2>

{q.options.map((opt,i)=>(

<label key={i} className="option">

<input
type="radio"
checked={selected===opt}
onChange={()=>handleSelect(opt)}
/>

{opt}

</label>

))}

<div className="buttons">

<button onClick={prevQuestion} disabled={current===0}>
Previous
</button>

<button onClick={markReview}>
Mark for Review
</button>

<button onClick={nextQuestion}>
Next
</button>

<button onClick={submitTest}>
Submit
</button>

</div>

</div>

<div className="palette">

<h3>Question Palette</h3>

<div className="palette-grid">

{questions.map((_,i)=>{

let status="not-visited"

if(answers[i]) status="answered"
else if(review[i]) status="review"
else if(visited[i]) status="not-answered"

return(

<div
key={i}
className={`box ${status}`}
onClick={()=>{
setCurrent(i)
setSelected(answers[i] || "")
setVisited({...visited,[i]:true})
}}
>
{i+1}
</div>

)

})}

</div>

<Calculator/>

</div>

</div>

)

}