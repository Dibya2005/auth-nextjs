"use client";

import React, { useState } from "react";
import Link from "next/link";
import axios from "axios";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await axios.post("/api/users/forgotpassword", { email });
      setMessage(res.data.message);
    } catch (err: any) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={onSubmit}
        className="flex w-full max-w-sm flex-col gap-3 rounded-lg bg-white p-6 shadow-md"
      >
        <h1 className="text-2xl font-bold">Forgot Password</h1>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="rounded-lg border border-gray-300 p-2 text-black"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-700"
        >
          Send Reset Link
        </button>
        {message && <p className="text-sm text-green-600">{message}</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Link href="/login" className="text-center text-sm text-blue-600 hover:underline">
          Back to login
        </Link>
      </form>
    </div>
  );
}