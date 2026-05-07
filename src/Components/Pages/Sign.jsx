// import React, { useState } from 'react'
// import { useNavigate, Link } from 'react-router-dom'
// import Navbar from './Navbar'
// import Footer from './Footer'

// export default function Sign() {

//   const [name,setName] = useState("");
//   const [email,setEmail] = useState("");
//   const [password,setPassword] = useState("");

//   const navigate = useNavigate();

//   const handleRegister = async(e)=>{
//   e.preventDefault();

//   const res = await fetch("http://localhost:3000/api/auth/register",{
//     method:"POST",
//     headers:{
//       "Content-Type":"application/json"
//     },
//     body: JSON.stringify({name,email,password})
//   })

//   const data = await res.json();

//   if(res.ok){
//     alert("Registered Successfully")
//   }else{
//     alert(data.msg)
//   }
// }

//     }catch(err){
//       console.log(err);
//     }
  

//   return (
//     <>
//       <Navbar />

//       <div className="m-4">
//         <div className="text-center">
//           <h6 className="section-title bg-white text-primary px-3">Register</h6>
//           <h1 className="mb-5">Sign Up</h1>
//         </div>

//         <div className="container" style={{ height: "60vh", minWidth: "70%" }}>

//           <form onSubmit={handleRegister}>

//             <div className="mb-3">
//               <label className="form-label">Name</label>
//               <input
//                 type="text"
//                 className="form-control"
//                 value={name}
//                 onChange={(e)=>setName(e.target.value)}
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Email</label>
//               <input
//                 type="email"
//                 className="form-control"
//                 value={email}
//                 onChange={(e)=>setEmail(e.target.value)}
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Password</label>
//               <input
//                 type="password"
//                 className="form-control"
//                 value={password}
//                 onChange={(e)=>setPassword(e.target.value)}
//               />
//             </div>

//             <div className='text-center'>
//               <button type="submit" className="btn btn-primary me-3">
//                 Register
//               </button>

//               <Link to="/login" className="btn btn-secondary">
//                 Already Login?
//               </Link>
//             </div>

//           </form>

//         </div>
//       </div>

//       <Footer />
//     </>
//   )
// }