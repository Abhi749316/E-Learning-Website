import { useState } from "react";
import "./uploadMooc.css";

export default function UploadMooc() {

const [exam,setExam] = useState("");
const [question,setQuestion] = useState("");
const [op1,setOp1] = useState("");
const [op2,setOp2] = useState("");
const [op3,setOp3] = useState("");
const [op4,setOp4] = useState("");
const [answer,setAnswer] = useState("");

const upload = async () => {

if(!exam || !question || !op1 || !op2 || !op3 || !op4 || !answer){
alert("Please fill all fields");
return;
}

try{

const res = await fetch("http://localhost:3000/api/mooc/add",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
exam,
question,
options:[op1,op2,op3,op4],
answer
})

});

await res.json()

alert("Question Uploaded Successfully")

}catch(error){

alert("Upload Failed")

}

};

return(

<div className="upload-container">

<div className="upload-card">

<h2>Upload MOOC Question</h2>

<select onChange={(e)=>setExam(e.target.value)}>
<option value="">Select Exam</option>
<option value="JEE">JEE</option>
<option value="NEET">NEET</option>
</select>

<input placeholder="Enter Question"
onChange={(e)=>setQuestion(e.target.value)}
/>

<input placeholder="Option 1"
onChange={(e)=>setOp1(e.target.value)}
/>

<input placeholder="Option 2"
onChange={(e)=>setOp2(e.target.value)}
/>

<input placeholder="Option 3"
onChange={(e)=>setOp3(e.target.value)}
/>

<input placeholder="Option 4"
onChange={(e)=>setOp4(e.target.value)}
/>

<input placeholder="Correct Answer"
onChange={(e)=>setAnswer(e.target.value)}
/>

<button onClick={upload}>
Upload Question
</button>

</div>

</div>

)

}