"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const urlToken = new URLSearchParams(window.location.search).get("token");
    setToken(urlToken || "");
  }, []);

  const onReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("/api/users/resetpassword", { token, newPassword });
      router.push("/login");
    } catch (err: any) {
      setError(err.response?.data?.error || "Reset failed");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={onReset}
        className="flex w-full max-w-sm flex-col gap-3 rounded-lg bg-white p-6 shadow-md"
      >
        <h1 className="text-2xl font-bold">Reset Password</h1>
        <label htmlFor="password">New Password</label>
        <input
          id="password"
          type="password"
          required
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Enter new password"
          className="rounded-lg border border-gray-300 p-2 text-black"
        />
        <button
          type="submit"
          disabled={!token}
          className="rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          Update Password
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>
    </div>
  );
}