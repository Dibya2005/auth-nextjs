import mongoose from 'mongoose'
const userSchema=new mongoose.Schema({
  username:{
    type:String,
    required:[true,"please provide user name"],
    unique:true

  },
  email:{
    type:String,
    required:[true,"please provide an email"],
      unique:true
    
  }
  ,
  password:{
    type:String,
    required:[true,"please provide a password"]
  },
  isVerified:{
    type:Boolean,
    default:false
  },
  role:{
    type:Boolean,
    default:false,
  },
  forgotPasswordToken:String,
  forgotPasswordTokenExpiry:Date,
  verifyTokenExpiry:Date,
  verifyToken:String,

})
const User = mongoose.models.User || mongoose.model("User", userSchema);
//if user model already exists then use that otherwise create a new one
export default User;
