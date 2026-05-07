import React from "react";
import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./certificate.css";

export default function Showresult(props){

const {user} = useAuth0()

const percentage = Math.round((props.result / props.total) * 100)

const certificateId = "CERT" + Math.floor(Math.random()*100000)

const today = new Date().toLocaleDateString()

const downloadCertificate = async () => {

const certificate = document.getElementById("certificate")

const canvas = await html2canvas(certificate,{
scale:3
})

const imgData = canvas.toDataURL("image/png")

const pdf = new jsPDF("landscape","px",[1120,790])

pdf.addImage(imgData,"PNG",0,0,1120,790)

pdf.save("certificate.pdf")

}

return(

<div className="showresult text-center">

<h3>Your Score : {props.result}</h3>
<h3>Total Score : {props.total}</h3>
<h3>Your Percentage : {percentage}%</h3>

<div className="result-buttons">

<button
className="quiz-btn try-btn"
onClick={props.tryAgain}
>
Try Again
</button>

<Link to={props.path}>
<button className="quiz-btn course-btn">
Watch Course
</button>
</Link>

{percentage >= 70 && (

<button
className="quiz-btn cert-btn"
onClick={downloadCertificate}
>
Download Certificate
</button>

)}

</div>

{/* Hidden Certificate */}

<div
id="certificate"
style={{
position:"absolute",
top:"-5000px",
left:"-5000px"
}}
>

<div className="cert-wrapper">

<div className="cert-left"></div>

<div className="cert-content">

<h2 className="cert-org">
My eLearning Institute
</h2>

<h1 className="cert-title">
Certificate
</h1>

<p className="cert-text">
This is to certify that
</p>

<h2 className="cert-name">
{user?.name}
</h2>

<p className="cert-text">
has successfully completed the
</p>

<h3 className="cert-course">
{props.exam} Course
</h3>

<p className="cert-desc">
This course includes professional learning content and quiz evaluation.
</p>

<p className="cert-date">
Completion Date : {today}
</p>

<div className="cert-signatures">

<div className="sign">
<div className="line"></div>
<p>Instructor</p>
</div>

<div className="sign">
<div className="line"></div>
<p>Director</p>
</div>

</div>

<div className="cert-id">
Certificate ID : {certificateId}
</div>

</div>

</div>

</div>

</div>

)

}