"use clent"
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
export default function VerifyEmailPage(){
  //token
  const [token,setToken]=useState("")
  const [verify,setVerified]=useState(false)
  const [error,setError]=useState(false)
  const verifyUserEmail=async ()=>{
    try{
      await axios.post('/api/users/verifyemail',{token})
      //
      setVerified(true)
    }
    catch(err:any){
      setError(true);
      console.log(err.response.data);
      


    }
  }
//update my token
useEffect(()=>{
  const url=window.location.search.split("=")[1];
  setToken(url)
}),[]
  //when you will running this when token changed
  useEffect(()=>{
    if(token.length>0){
      verifyUserEmail()
    }

  },[token])
  return(
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl ">Verify Email</h1>
      <h2 className="p-2 bg-amber-600 ">{token ? `${token}`:`no token`}</h2>
      {verify && (
                <div>
                    <h2 className="text-2xl">Email Verified</h2>
                    <Link href="/login">
                        Login
                    </Link>
                </div>
            )} 
            {error && (
                <div>
                    <h2 className="text-2xl bg-red-500 text-black">Error</h2>
                    
                </div>
            )}
            
</div>
  )
}