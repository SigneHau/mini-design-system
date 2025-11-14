"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { SessionsForm } from "@/components/SessionsForm";

export default function SessionsPage() {
  const router = useRouter();
  const [message, setMessage] = useState(null);

  // states for all form fields
  const [title, setTitle] = useState("");
  const [teacher_name, setTeacher_name] = useState("");
  const [starts_at, setStarts_at] = useState("");
  const [ends_at, setEnds_at] = useState("");
  const [location, setLocation] = useState("");

  // submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase.from("sessions").insert([
      {
        title,
        teacher_name,
        starts_at,
        ends_at,
        location,
      },
    ]);

    if (error) {
      setMessage(`Session creation failed: ${error.message}`);
      return;
    }

    setMessage("Session created successfully!");
    // optional redirect after success
    router.push("/sessions");
  };

  return (
    <div className="flex justify-center py-24">
      <SessionsForm
        title={title}
        teacher_name={teacher_name}
        starts_at={starts_at}
        ends_at={ends_at}
        location={location}
        onTitleChange={(e) => setTitle(e.target.value)}
        onTeacher_nameChange={(e) => setTeacher_name(e.target.value)}
        onStarts_atChange={(e) => setStarts_at(e.target.value)}
        onEnds_atChange={(e) => setEnds_at(e.target.value)}
        onLocationChange={(e) => setLocation(e.target.value)}
        onSubmit={handleSubmit}
      />
      {message && (
        <p className="text-center text-sm text-red-500 mt-4">{message}</p>
      )}
    </div>
  );
}
