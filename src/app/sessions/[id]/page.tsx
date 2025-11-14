import { supabase } from "lib/supabaseClient";


export default async function SessionDetailPage({ params }: { params: { id: string } }) {
  const { data } = await supabase.from("sessions").select("*").eq("id", params.id).single();

  if (!data) return <p>Session ikke fundet</p>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-2">{data.title}</h1>
      <p>Underviser: {data.teacher_name}</p>
      <p>Lokale: {data.location}</p>
    </div>
  );
}
