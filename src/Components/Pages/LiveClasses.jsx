import { useEffect, useState } from "react";

export default function LiveClasses(){

const [classes,setClasses] = useState([]);

useEffect(()=>{

fetch("http://localhost:3000/api/live")
.then(res=>res.json())
.then(data=>setClasses(data))

},[])

return(

<div className="container mt-5">

<style>
{`

body{
background:#f4f6fb;
font-family:Arial;
}

/* TITLE */
.page-title{
font-weight:bold;
margin-bottom:30px;
}

/* CARD */
.live-card{
background:white;
border-radius:12px;
width: 500px;
padding:20px;
margin-bottom:25px;
box-shadow:0 4px 15px rgba(0,0,0,0.08);
transition:0.3s;
}

.live-card:hover{
transform:translateY(-5px);
box-shadow:0 8px 25px rgba(0,0,0,0.15);
}

/* HEADER */
.live-header{
display:flex;
justify-content:space-between;
align-items:center;
margin-bottom:15px;
}

.live-title{
font-size:20px;
font-weight:bold;
}

/* LIVE BADGE */
.live-badge{
background:red;
color:white;
padding:4px 5px;
border-radius:20px;
font-size:12px;
animation:blink 1s infinite;
}

@keyframes blink{
0%{opacity:1}
50%{opacity:0.4}
100%{opacity:1}
}

/* VIDEO */
.video-box{
border-radius:10px;
overflow:hidden;
margin-top:10px;
}

/* BUTTON */
.join-btn{
background:#0d6ef;
color:white;
border:none;
padding:10px 18px;
border-radius:6px;
cursor:pointer;
transition:0.3s;
}

.join-btn:hover{
background:#084298;
}

/* EMPTY */
.empty{
text-align:center;
margin-top:100px;
color:#777;
}

`}
</style>

<h2 className="page-title">🔴 Live Classes</h2>

{classes.length === 0 ? (
  <h4 className="empty">No live classes available</h4>
) : (

classes.map((cls,i)=>(

<div key={i} className="live-card">

<div className="live-header">

<span className="live-title">{cls.title}</span>

<span className="live-badge">🔴 LIVE</span>

</div>

{cls.platform==="youtube" ? (

<div className="video-box">

<iframe
width="100%"
height="300"
src={cls.link
.replace("watch?v=","embed/")
.replace("live/","embed/")}
title="live"
allowFullScreen
/>

</div>

) : (

<a href={cls.link} target="_blank" rel="noreferrer">
<button className="join-btn">Join Live Class</button>
</a>

)}

</div>

))

)}

</div>

)
}