import {useEffect,useState} from "react"

export default function Leaderboard(){

const [data,setData]=useState([])

useEffect(()=>{

fetch("http://localhost:3000/api/leaderboard")
.then(res=>res.json())
.then(data=>setData(data))

},[])

return(

<div style={{padding:"50px"}}>

<h1>Leaderboard</h1>

{data.map((d,i)=>(
<p key={i}>
{i+1}. {d.name} - {d.score}
</p>
))}

</div>

)

}