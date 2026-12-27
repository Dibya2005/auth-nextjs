import { connectDB } from "@/src/dbConfig/dbConfig";
import { NextRequest,NextResponse } from "next/server";
import User from "@/src/models/userModel"
import { log } from "console";
connectDB();
export async function POST(req:NextRequest){
  try {
    const reqBody=await req.json()
    const {token}=reqBody
    //find use rbased on the token
    const user = await User.findOne({verifyToken: token, verifyTokenExpiry: {$gt: Date.now()}});
    if(!user){
      return NextResponse.json({error: "Invalid token"}, {status: 400})
    }
    console.log(user);
    user.isVerfied = true;
        user.verifyToken = undefined;
        user.verifyTokenExpiry = undefined;
        await user.save()
        return NextResponse.json({message:"email verified",
          success:true
        })
    
  } catch (error:any) {
    return NextResponse.json({error:error.message},{status:500})
    
    
  }
}