const mongoose = require("mongoose")

const moocSchema = new mongoose.Schema({

exam:{
type:String,
required:true
},

subject:{
type:String,
default:"General"
},

question:{
type:String,
required:true
},

options:{
type:[String],
required:true
},

answer:{
type:String,
required:true
},

difficulty:{
type:String,
default:"Medium"
},

createdAt:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("MoocQuestion",moocSchema)