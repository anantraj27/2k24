const mongoose = require("mongoose")

const RegistrationSchema = new mongoose.Schema({

name:String,
email:String,
registrationNo:String,
rollNo:String,
category:String,
event:String

})

module.exports = mongoose.model("Registration", RegistrationSchema)