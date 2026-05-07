import { useState } from "react";
import "./Calculator.css";

export default function Calculator(){

const [show,setShow] = useState(false)
const [input,setInput] = useState("")

const calculate = ()=>{
try{
setInput(eval(input).toString())
}catch{
setInput("Error")
}
}

return(
<>

<div className="calc-icon" onClick={()=>setShow(!show)}>
🧮
</div>

{show && (

<div className="calc-box">

<input
value={input}
onChange={(e)=>setInput(e.target.value)}
placeholder="0"
/>

<div className="calc-buttons">

<button onClick={()=>setInput(input+"7")}>7</button>
<button onClick={()=>setInput(input+"8")}>8</button>
<button onClick={()=>setInput(input+"9")}>9</button>
<button onClick={()=>setInput(input+"/")}>/</button>

<button onClick={()=>setInput(input+"4")}>4</button>
<button onClick={()=>setInput(input+"5")}>5</button>
<button onClick={()=>setInput(input+"6")}>6</button>
<button onClick={()=>setInput(input+"*")}>*</button>

<button onClick={()=>setInput(input+"1")}>1</button>
<button onClick={()=>setInput(input+"2")}>2</button>
<button onClick={()=>setInput(input+"3")}>3</button>
<button onClick={()=>setInput(input+"-")}>-</button>

<button onClick={()=>setInput("")}>C</button>
<button onClick={()=>setInput(input+"0")}>0</button>
<button onClick={calculate}>=</button>
<button onClick={()=>setInput(input+"+")}>+</button>

</div>

</div>

)}

</>
)

}