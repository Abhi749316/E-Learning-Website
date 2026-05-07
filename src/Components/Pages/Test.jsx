import React from 'react'
import Navbar from './Navbar'
import { Link } from 'react-router-dom'
import "./Test.css"
import Footer from './Footer'

export default function Test() {

return (
<>
<Navbar/>

<div className="quiz-section">

<div className="quiz-header">

<h1>Test Your Knowledge</h1>

<p>
Attempt quizzes and evaluate your skills in different technologies.
Improve your learning with real assessments.
</p>

</div>

<div className="quiz-container">

<Link to="/test/java" className="quiz-card">

<h3>Java Programming</h3>

<p>Test your core Java programming knowledge.</p>

<button>Start Test</button>

</Link>


<Link to="/test/fullstack" className="quiz-card">

<h3>Full Stack Development</h3>

<p>Evaluate your full stack development skills.</p>

<button>Start Test</button>

</Link>


<Link to="/test/React" className="quiz-card">

<h3>React JS</h3>

<p>Check your React concepts and fundamentals.</p>

<button>Start Test</button>

</Link>


<Link to="/test/Javascript" className="quiz-card">

<h3>JavaScript</h3>

<p>Test your JavaScript programming knowledge.</p>

<button>Start Test</button>

</Link>

</div>

</div>

<Footer/>

</>
)
}