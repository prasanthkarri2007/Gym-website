"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Login Successful");
    router.push("/dashboard");
  }

  async function signInWithGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000/dashboard",
      },
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="w-full max-w-md border border-white/10 p-8">
        <h1 className="mb-6 text-4xl font-bold text-white">
          Login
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
          onClick={signInWithGoogle}
          className="
            mb-4
            w-full
            border
            border-white/10
            py-3
            font-medium
            text-white
            transition-all
            hover:border-lime-400/40
            hover:bg-zinc-900
          "
        >
          Continue with Google
        </button>

        <button
          onClick={handleLogin}
          className="
            w-full
            bg-lime-400
            py-3
            font-bold
            text-black
            transition-all
            hover:brightness-110
          "
        >
          Login
        </button>
      </div>
    </div>
  );
}