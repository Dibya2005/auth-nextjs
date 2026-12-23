"use client"
import React from 'react'

export default async function Userprofile({params}:any) {
  const { id } = await params;
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 py-2">
      <h1>profile</h1>
      <hr />
      <p className="text-4xl">profile page 
        <span className="p-2 bg-orange-200 text-black"> {id}</span>
      </p>
    </div>
  )
}
