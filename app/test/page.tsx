"use client";

import { supabase } from "@/lib/supabase";

export default function TestPage() {
  async function testConnection() {
    const { data, error } = await supabase
      .from("profiles")
      .select("*");

    console.log(data);
    console.log(error);

    alert(error ? "Error" : "Connected Successfully");
  }

  return (
    <div className="p-10">
      <button
        onClick={testConnection}
        className="bg-lime-400 px-6 py-3 text-black"
      >
        Test Supabase
      </button>
    </div>
  );
}