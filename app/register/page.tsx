"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Check your email to verify account");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-md border border-white/10 p-8">
        <h1 className="mb-6 text-4xl font-bold text-white">
          Register
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="mb-4 w-full bg-zinc-900 p-3 text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="mb-4 w-full bg-zinc-900 p-3 text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-lime-400 py-3 font-bold text-black"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}