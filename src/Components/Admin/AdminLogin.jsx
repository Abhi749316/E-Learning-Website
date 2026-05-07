import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./adminLogin.css";

export default function AdminLogin(){

const navigate = useNavigate()

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const login = ()=>{

if(email==="admin@gmail.com" && password==="admin123"){

navigate("/admin/dashboard")

}else{

alert("Invalid Login")

}

}

return(

<div className="login-container">

<div className="login-card">

<div className="avatar">
<i className="fa fa-user"></i>
</div>

<div className="input-box">

<input
type="text"
placeholder="Email ID"
onChange={(e)=>setEmail(e.target.value)}
/>

</div>

<div className="input-box">

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

</div>

<div className="options">

<label>
<input type="checkbox"/> Remember me
</label>

<a href="#">Forgot Password?</a>

</div>

<button onClick={login}>LOGIN</button>

</div>

</div>

)
}