import { getDataFromToken } from "@/src/helpers/getDtaFromToken";
import { NextRequest,NextResponse } from "next/server";
import User from "@/src/models/userModel";
import { connectDB } from "@/src/dbConfig/dbConfig";
import { error } from "console";
connectDB()
//
export async function GET(req:NextRequest){
  try{
    const userId=await getDataFromToken(req);
    const user=await User.findOne({_id:userId}).select("-password") //excludes password field
    return NextResponse.json({
      message:"User Found",
      data:user
    })

  }
  catch(err:any){
    return NextResponse.json({error:err.message},{status:400})
  }
}