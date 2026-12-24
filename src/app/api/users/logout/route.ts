import { error } from "console";
import { NextResponse } from "next/server"; 
export async function GET(){
  try{
    //create a response that capable of removing the cookies 
    const res=await NextResponse.json({
      message:"logout response",
      sucess:true
    })
    //response can iterceect with cookies
    res.cookies.set("token","",{httpOnly:true,expires:new Date(0)})
    return res;

  } catch(err:any){
    return NextResponse.json({error:err.message},{status:500})
  }
}