"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");

  useEffect(() => {
    async function getUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      console.log(user.id);
setEmail(user.email || "");
    }

    getUser();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }
  async function handleBooking() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  const { error } = await supabase
    .from("bookings")
    .insert([
      {
        user_id: user.id,
        booking_date: new Date(),
      },
    ]);

  if (error) {
    alert(error.message);
    return;
  }

  alert("Session Booked Successfully");
}

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">

        {/* Header */}
        <div className="mb-12">
          <p className="mb-3 uppercase tracking-[0.3em] text-lime-400">
            Member Portal
          </p>

          <h1 className="heading-font text-5xl md:text-7xl">
            FITNESS FOREST
          </h1>

          <p className="mt-4 text-zinc-400">
            Welcome back, {email}
          </p>
        </div>

        {/* Welcome Card */}
        <div className="mb-8 border border-white/10 bg-[#0b0f12] p-8">
          <h2 className="text-3xl font-bold">
            Welcome Champion 👋
          </h2>

          <p className="mt-3 text-zinc-400">
            Track your membership, upcoming sessions,
            and fitness progress all in one place.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          <div className="border border-white/10 bg-[#0b0f12] p-6 hover:border-lime-400/40 transition-all">
            <p className="text-sm uppercase tracking-wider text-zinc-500">
              Membership
            </p>

            <h3 className="mt-3 text-4xl font-bold text-lime-400">
              Premium
            </h3>
          </div>

          <div className="border border-white/10 bg-[#0b0f12] p-6 hover:border-lime-400/40 transition-all">
            <p className="text-sm uppercase tracking-wider text-zinc-500">
              Status
            </p>

            <h3 className="mt-3 text-4xl font-bold text-lime-400">
              Active
            </h3>
          </div>

          <div className="border border-white/10 bg-[#0b0f12] p-6 hover:border-lime-400/40 transition-all">
            <p className="text-sm uppercase tracking-wider text-zinc-500">
              Sessions
            </p>

            <h3 className="mt-3 text-4xl font-bold text-lime-400">
              3
            </h3>
          </div>

          <div className="border border-white/10 bg-[#0b0f12] p-6 hover:border-lime-400/40 transition-all">
            <p className="text-sm uppercase tracking-wider text-zinc-500">
              Progress
            </p>

            <h3 className="mt-3 text-4xl font-bold text-lime-400">
              72%
            </h3>
          </div>

        </div>

        {/* Two Column Layout */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          {/* Next Session */}
          <div className="border border-white/10 bg-[#0b0f12] p-8">
            <h2 className="mb-4 text-2xl font-bold">
              Next Session
            </h2>

            <div className="space-y-3 text-zinc-400">
              <p>🏋️ Strength Training</p>
              <p>📅 Tomorrow</p>
              <p>⏰ 6:00 PM</p>
            </div>

            <button
              className="
              mt-6
              bg-lime-400
              px-6
              py-3
              font-bold
              text-black
              "
            >
              View Schedule
            </button>
          </div>

          {/* Membership */}
          <div className="border border-white/10 bg-[#0b0f12] p-8">
            <h2 className="mb-4 text-2xl font-bold">
              Membership Details
            </h2>

            <div className="space-y-3 text-zinc-400">
              <p>Plan: Premium Membership</p>
              <p>Billing: Monthly</p>
              <p>Status: Active</p>
            </div>

            <button
              className="
              mt-6
              border
              border-lime-400
              px-6
              py-3
              text-lime-400
              transition-all
              hover:bg-lime-400
              hover:text-black
              "
            >
              Upgrade Plan
            </button>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="mt-8 border border-white/10 bg-[#0b0f12] p-8">
          <h2 className="mb-6 text-2xl font-bold">
            Quick Actions
          </h2>

          <div className="flex flex-wrap gap-4">
            <button
  onClick={handleBooking}
  className="bg-lime-400 px-8 py-4 font-bold text-black"
>
  Book Session
</button>

            <button className="border border-white/10 px-6 py-3">
              View Progress
            </button>

            <button className="border border-white/10 px-6 py-3">
              Contact Coach
            </button>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="
            mt-10
            bg-red-500
            px-8
            py-4
            font-bold
            text-white
            transition-all
            hover:bg-red-600
          "
        >
          Logout
        </button>

      </div>
    </div>
  );
}