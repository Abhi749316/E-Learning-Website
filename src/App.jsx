import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./Components/Pages/Home";
import About1 from "./Components/Routes/About1";
import Courses1 from "./Components/Routes/Courses1";
import Team1 from "./Components/Routes/Team1";
import Testimonial1 from "./Components/Routes/Testimonial1";
import Contact1 from "./Components/Routes/Contact1";
import ErrorPage from "./Components/Pages/ErrorPage";

import Login from "./Components/Pages/login";   // ✅ FIXED (capital L)

import Javaprog from "./Components/Course/Javaprog";
import Dsa from "./Components/Course/Dsa";
import Mern from "./Components/Course/Mern";
import Fullstack from "./Components/Course/Fullstack";
import Programming from "./Components/Course/Programming";
import ShowBook from "./Components/Ebook/ShowBook";
import BotpressChatbot from "./Components/Ebook/BotpressChatbot";
import Reactjs from "./Components/Course/Reactjs";
import Express from "./Components/Course/Express";
import Nodejs from "./Components/Course/Nodejs";
import Mongodb from "./Components/Course/Mongodb";
import Mysql from "./Components/Course/Mysql";
import Javascript from "./Components/Course/Javascript";
import Html from "./Components/Course/Html";
import Css from "./Components/Course/Css";
import Advjava from "./Components/Course/Advjava";

import JavaQuiz from "./Components/Quiz/JavaQuiz";
import Test from "./Components/Pages/Test";
import FullstackQuiz from "./Components/Quiz/FullstackQuiz";
import JavascriptQuiz from "./Components/Quiz/JavascriptQuiz";
import ReactQuiz from "./Components/Quiz/ReactQuiz";

import Profile from "./Components/Pages/Profile";
import FeedbackAll from "./Components/Pages/FeedbackAll";

import MoocSelect from "./Components/Pages/mooc/MoocSelect";
import JeeTest from "./Components/Pages/mooc/JeeTest";
import NeetTest from "./Components/Pages/mooc/NeetTest";

import AdminLogin from "./Components/Admin/AdminLogin";
import AdminDashboard from "./Components/Admin/AdminDashboard";
import UploadMooc from "./Components/Admin/UploadMooc";

import Leaderboard from "./Components/Pages/Leaderboard";
import LiveClasses from "./Components/Pages/LiveClasses";
import AddLiveClass from "./Components/Admin/AddLiveClass";

/* ================= 🔒 PROTECTED ROUTE ================= */

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>

          {/* ================= PUBLIC ================= */}

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About1 />} />
          <Route path="/courses" element={<Courses1 />} />
          <Route path="/team" element={<Team1 />} />
          <Route path="/testimonial" element={<Testimonial1 />} />
          <Route path="/contact" element={<Contact1 />} />
          <Route path="/error" element={<ErrorPage />} />

          {/* ================= AUTH ================= */}

          <Route path="/login" element={<Login />} />

          {/* ================= PROTECTED ================= */}

          <Route path="/profile" element={
            <ProtectedRoute><Profile /></ProtectedRoute>
          } />

          <Route path="/test" element={
            <ProtectedRoute><Test /></ProtectedRoute>
          } />

          <Route path="/test/java" element={
            <ProtectedRoute><JavaQuiz /></ProtectedRoute>
          } />

          <Route path="/test/fullstack" element={
            <ProtectedRoute><FullstackQuiz /></ProtectedRoute>
          } />

          <Route path="/test/javascript" element={
            <ProtectedRoute><JavascriptQuiz /></ProtectedRoute>
          } />

          <Route path="/test/react" element={
            <ProtectedRoute><ReactQuiz /></ProtectedRoute>
          } />

          <Route path="/mooc" element={
            <ProtectedRoute><MoocSelect /></ProtectedRoute>
          } />

          <Route path="/mooc/jee" element={
            <ProtectedRoute><JeeTest /></ProtectedRoute>
          } />

          <Route path="/mooc/neet" element={
            <ProtectedRoute><NeetTest /></ProtectedRoute>
          } />

          <Route path="/leaderboard" element={
            <ProtectedRoute><Leaderboard /></ProtectedRoute>
          } />

          {/* ================= ADMIN ================= */}

          <Route path="/admin-login" element={<AdminLogin />} />

          <Route path="/admin/dashboard" element={
            <ProtectedRoute><AdminDashboard /></ProtectedRoute>
          } />

          <Route path="/admin/upload" element={
            <ProtectedRoute><UploadMooc /></ProtectedRoute>
          } />
<Route path="/live" element={<LiveClasses />} />

<Route path="/admin/live" element={
  <ProtectedRoute><AddLiveClass /></ProtectedRoute>
} />
          {/* ================= COURSES ================= */}

          <Route path="/courses/java" element={<Javaprog />} />
          <Route path="/courses/dsa" element={<Dsa />} />

          <Route path="/courses/mern" element={<Mern />} />
          <Route path="/courses/mern/nodejs" element={<Nodejs />} />
          <Route path="/courses/mern/express" element={<Express />} />
          <Route path="/courses/mern/react" element={<Reactjs />} />
          <Route path="/courses/mern/mongodb" element={<Mongodb />} />

          <Route path="/courses/fullstack" element={<Fullstack />} />
          <Route path="/courses/fullstack/sql" element={<Mysql />} />
          <Route path="/courses/fullstack/nodejs" element={<Nodejs />} />
          <Route path="/courses/fullstack/express" element={<Express />} />
          <Route path="/courses/fullstack/react" element={<Reactjs />} />
          <Route path="/courses/fullstack/mongodb" element={<Mongodb />} />
          <Route path="/courses/fullstack/javascript" element={<Javascript />} />
          <Route path="/courses/fullstack/html" element={<Html />} />
          <Route path="/courses/fullstack/css" element={<Css />} />

          <Route path="/cources/programming" element={<Programming />} />
          <Route path="/cources/programming/java" element={<Javaprog />} />
          <Route path="/cources/programming/advJava" element={<Advjava />} />
          <Route path="/cources/programming/javascript" element={<Javascript />} />

          {/* ================= OTHER ================= */}

          <Route path="/library" element={<ShowBook />} />
          <Route path="/feedback" element={<FeedbackAll />} />

          <Route path="*" element={<ErrorPage />} />

        </Routes>
      </BrowserRouter>

      <BotpressChatbot />
    </>
  );
}

export default App;