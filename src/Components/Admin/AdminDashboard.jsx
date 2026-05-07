import { Link } from "react-router-dom";
import "./AdminDashboard.css";

export default function AdminDashboard(){

return(

<div className="admin-container">

{/* Sidebar */}

<div className="sidebar">

<h2 className="logo">ADMIN</h2>

<Link to="/admin/dashboard">Dashboard</Link>
<Link to="/admin/upload">Upload Question</Link>

<Link to="/admin/live">
  <button style={{
    padding:"10px 15px",
    margin:"10px",
    background:"#0d47a1",
    color:"white",
    border:"none",
    borderRadius:"5px",
    cursor:"pointer"
  }}>
    Add Live Class
  </button>
</Link>

</div>


{/* Main Dashboard */}

<div className="dashboard">

<h1>Dashboard</h1>

{/* Cards */}

<div className="cards">

<div className="card purple">
<h2>178+</h2>
<p>Total Questions</p>
</div>

<div className="card blue">
<h2>JEE</h2>
<p>Exam Questions</p>
</div>

<div className="card red">
<h2>NEET</h2>
<p>Exam Questions</p>
</div>

<div className="card orange">
<h2>Admin</h2>
<p>Panel Access</p>
</div>

</div>


{/* Analytics Section */}

<div className="analytics">

<div className="chart">

<h3>Quiz Activity</h3>

<p>Students attempting tests will appear here.</p>

</div>


<div className="upload-box">

<h3>Manage Questions</h3>

<p>Upload new MOOC questions for JEE & NEET exams.</p>

<Link to="/admin/upload">

<button className="upload-btn">
Upload Question
</button>

</Link>

</div>

</div>

</div>

</div>

)

}