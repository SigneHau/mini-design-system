"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function NavBar() {
  const router = useRouter();

  return (
    <header className="bg-cyan-950 text-white px-6 py-3">
      <nav className="flex items-center justify-between">
        {/* Venstre side: links */}
        <div className="flex gap-8">
          <Link href="/">Session Planner</Link>
          <Link href="/teachers">Teachers</Link>
          <Link href="/sessions">Sessions</Link>
        </div>

        {/* Højre side: knapper */}
        <div className="flex gap-6">
          <Button variant="secondary" className="p-4" onClick={() => router.push("/login")}>
            Log in
          </Button>
          <Button variant="myDesign" className="p-4" onClick={() => router.push("/signup")}>
            Sign up
          </Button>
        </div>
      </nav>
    </header>
  );
}