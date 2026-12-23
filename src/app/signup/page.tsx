"use client"
//THIS MAKE THIS CLIENT COMP
import Link from 'next/link'
import React from 'react'
import {useRouter} from 'next/navigation'
import axios from "axios"
import {toast} from 'react-hot-toast'
const signup = () => {
  const router=useRouter();


  const [user,setUser]=React.useState({
    email:"",
    password:"",
    username:""
  })
  const [buttonDisabled,setbuttonDisabled]=React.useState(false)
const [Loading,setLoading]=React.useState(false)
  const onSignedUp=async()=>{
    try{
      setLoading(true);
      const response=await axios.post("/api/users/signup",user)
      console.log("sign up success",response.data);
      router.push("/login") //navigate the user to login page on succesful signup

    } catch(err:any){
      console.log("sign up failed ",err.message);
      toast.error(err.message)
    } finally{
      setLoading(false);
    }

  }
  React.useEffect(()=>{
    if(user.email.length>0){
      setbuttonDisabled(false);
    }
    else{
      setbuttonDisabled(true)
    }
  },[user])
  //use effect depend on the user


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 py-2">
      <h1>{Loading ? "Processing...":"Signup Page"}</h1>
      {/* Add your signup form or components here */}
      <hr />
      <label htmlFor="username">Username</label>
      <input
        id="username"
        type="text"
        value={user.username}
        onChange={(e) => setUser({ ...user, username: e.target.value })}
        placeholder="username"
      />
     <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="email"
      />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="password"
      />
      <button
        onClick={onSignedUp}
        className="mt-4 rounded-lg border border-gray-300 bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none"
      >
        {buttonDisabled ? "no signed up":"Signed up"}
      </button>
    <Link href="/login" className="mt-2 text-blue-600 hover:underline">
        Visit login page
      </Link>
    </div>
  )
}

export default signup