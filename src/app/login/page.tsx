
"use client"
//THIS MAKE THIS CLIENT COMP
import Link from 'next/link'
import React from 'react'
import { useRouter } from 'next/navigation'
import axios from "axios"
import {toast} from 'react-hot-toast'

const Login = () => {
  const router=useRouter();

  const [user, setUser] = React.useState({
    email: "",
    password: "",
  })

  const [buttonDisabled,setbuttonDisabled]=React.useState(true)
  const [Loading,setLoading]=React.useState(false)

  const onLogin = async () => {
    try{
      setLoading(true);

      const res=await axios.post("/api/users/login",user);

      console.log("login success",res.data);
      toast.success("login success")

      router.push('/profile')

    }
    catch(err:any){
      console.log("login failed",err.message);
      toast.error(
        err.response?.data?.error || err.message
      )
    } finally{
      setLoading(false)
    }
  }

  React.useEffect(()=>{
    if(user.email.length>0 && user.password.length>0){
      setbuttonDisabled(false);
    }
    else{
      setbuttonDisabled(true)
    }
  },[user])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 py-2">
      <h1>{Loading ? "processing" : "login"}</h1>
      <hr />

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
        onClick={onLogin}
        disabled={buttonDisabled || Loading}
        className="mt-4 rounded-lg border border-gray-300 bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none disabled:opacity-50"
      >
        {Loading ? "Processing..." : "Login"}
      </button>

      <Link href="/signup" className="mt-2 text-blue-600 hover:underline">
        Visit signup page
      </Link>
      <Link href="/forgotpassword" className="mt-2 text-sm text-blue-600 hover:underline">
  Forgot password?
</Link>
    </div>
  )
}

export default Login
