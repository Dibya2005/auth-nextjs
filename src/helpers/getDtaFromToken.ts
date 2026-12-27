import { NextRequest } from "next/server";
import jwt from 'jsonwebtoken'
import { error } from "console";
import env from 'dotenv'
export const getDataFromToken=(request:NextRequest)=>{
  try{
    //get the token
    const token = request.cookies.get("token")?.value|| "" 
    const decodedToken:any=jwt.verify(token,process.env.TOKEN_SECRET!) //env file may or maynot have the Key
    //now its upto you you want direct decoded token or get id from it
    return decodedToken.id;

  } catch(err:any){
    throw new Error(err.message)

  }
}