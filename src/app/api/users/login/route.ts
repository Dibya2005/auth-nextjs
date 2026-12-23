
import { connectDB } from "@/src/dbConfig/dbConfig"
import User from "@/src/models/userModel"
//deal req and res
import { NextRequest, NextResponse } from "next/server"
import bcryptjs from "bcryptjs"
import { error } from "console"
import jwt from "jsonwebtoken"
connectDB()
export async function POST(req:NextRequest){
  try{
    const reqBody=await req.json()
    const {email,password}=reqBody;
    //find user exist or not
    const user=await User.findOne({email})
    if(!user){
      return NextResponse.json({error:"USer does not exist"},{status:400})
      const validPassword=await bcryptjs.compare(password,user.password)
      //passwoird coming from req.body and password in db
      if(!validPassword){
        return NextResponse.json({
          error:"invalid password"
        },{
          status:400
        })
      }
      //lets prepare the data
      //create  a token using jwt 
      //create token data
      const tokenData={
        id:user._id,
        username:user.username,
        email:user.email

      }
      //create token
      const token=await jwt.sign(tokenData,process.env.TOKEN_SECRET!,{expiry:"1h"}) //token secret is have or not we not sure so exclemetory sign
      const res=NextResponse.json({
        message:"Login Successful",
        success:true
      })
      //if you have this response which can go ahead and access your cookies
      res.cookies.set("token",token,{
        httpOnly:true
      })
      return res;
      
      

    }

  }
  catch(err:any){
    return NextResponse.json({error:err.message})
  }
}