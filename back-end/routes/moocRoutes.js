const express = require("express")
const router = express.Router()

const jwt = require("jsonwebtoken")
const MoocQuestion = require("../models/MoocQuestion")

const SECRET = "mysecretkey"

/* ================= 🔒 VERIFY TOKEN ================= */

const verifyToken = (req,res,next)=>{

  const token = req.headers.authorization

  if(!token){
    return res.status(401).json({msg:"No token, access denied"})
  }

  try{
    const decoded = jwt.verify(token, SECRET)
    req.user = decoded
    next()
  }catch(err){
    return res.status(401).json({msg:"Invalid token"})
  }

}

/* ================= ADD QUESTION (PROTECTED) ================= */

router.post("/add", verifyToken, async(req,res)=>{

  try{

    const q = new MoocQuestion(req.body)
    await q.save()

    res.json({message:"Question Added"})

  }catch(err){
    res.status(500).json({error:err.message})
  }

})

/* ================= RANDOM QUESTIONS (PROTECTED) ================= */

router.get("/:exam", verifyToken, async(req,res)=>{

  try{

    const examType = req.params.exam

    const data = await MoocQuestion.aggregate([
      { $match:{exam:examType}},
      { $sample:{size:50}}
    ])

    res.json(data)

  }catch(err){
    res.status(500).json({error:err.message})
  }

})

module.exports = router