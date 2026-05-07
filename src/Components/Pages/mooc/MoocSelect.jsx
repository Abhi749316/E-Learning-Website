import { useNavigate } from "react-router-dom"
import "../mooc/mooc.css"

export default function Mooc(){

const navigate = useNavigate()

return(

<div className="mooc-container">

{/* JEE CARD */}

<div className="exam-card jee">

<h1>JEE QUIZ</h1>

<ul>
<li>⏱ Time : 30 Minutes</li>
<li>❓ Total Questions : 50</li>
<li>🎯 Subject : MoocTest</li>
<li>📊 Instant Result</li>
</ul>

<button onClick={()=>navigate("/mooc/Jee")}>
START QUIZ
</button>

</div>


{/* NEET CARD */}

<div className="exam-card neet">

<h1>NEET QUIZ</h1>

<ul>
<li>⏱ Time : 30 Minutes</li>
<li>❓ Total Questions : 50</li>
<li>🧬 Subject : MoocTest</li>
<li>📊 Instant Result</li>
</ul>

<button onClick={()=>navigate("/mooc/Neet")}>
START QUIZ
</button>

</div>

</div>

)

}