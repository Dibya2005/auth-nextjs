"use client"
import React from 'react'
import axios from "axios"
import Link from 'next/link'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
export default function profile() {
   const router=useRouter()
  const logout=async()=>{
      
    try{
    
      await axios.get('/api/users/logout')
      toast.success("login success")
      router.push('/login')
    } catch(err:any){
      console.log(err.message)

    }
  }
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 py-2">
      <h1>profile</h1>
      <hr />
      <p>profile page</p>
      <button onClick={logout} className='flex '>Logout</button>
    </div>
  )
}
