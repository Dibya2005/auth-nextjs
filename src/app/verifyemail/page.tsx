"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

export default function VerifyEmailPage() {
  const [token, setToken] = useState("");
  const [verify, setVerified] = useState(false);
  const [error, setError] = useState(false);
  const hasVerified = useRef(false);

  const verifyUserEmail = async (verifyToken: string) => {
    try {
      await axios.post("/api/users/verifyemail", { token: verifyToken });
      setVerified(true);
      setError(false);
    } catch (err: any) {
      setError(true);
      console.log(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    const urlToken = new URLSearchParams(window.location.search).get("token");
    setToken(urlToken || "");
  }, []);

  useEffect(() => {
    if (token.length > 0 && !hasVerified.current) {
      hasVerified.current = true;
      verifyUserEmail(token);
    }
  }, [token]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl">Verify Email</h1>
      <h2 className="p-2 bg-amber-600">{token ? `${token}` : "no token"}</h2>
      {verify && (
        <div>
          <h2 className="text-2xl">Email Verified</h2>
          <Link href="/login">Login</Link>
        </div>
      )}
      {error && (
        <div>
          <h2 className="text-2xl bg-red-500 text-black">Error</h2>
        </div>
      )}
    </div>
  );
}