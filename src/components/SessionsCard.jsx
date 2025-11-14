"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function SessionsCard({ sessions }) {
  const formatTime = (timeString) => {
    if (!timeString) return "-";
    const date = new Date(timeString);
    return date.toLocaleTimeString("da-DK", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = (timeString) => {
    if (!timeString) return "-";
    const date = new Date(timeString);
    return date.toLocaleDateString("da-DK", {
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (!sessions || sessions.length === 0) {
    return (
      <Card className="w-full border-2 border-cyan-950 rounded-2xl">
        <CardHeader>
          <CardTitle>Ingen sessioner fundet</CardTitle>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="w-full border-2 border-cyan-950 rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="text-black text-2xl">
          Planlagte sessioner
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="hidden md:table-header-group">
              <tr className="border-b border-cyan-950 bg-cyan-50/40">
                <th className="py-2 text-cyan-950 font-semibold">Dato</th>
                <th className="py-2 text-cyan-950 font-semibold">Fag</th>
                <th className="py-2 text-cyan-950 font-semibold">Underviser</th>
                <th className="py-2 text-cyan-950 font-semibold">Lokale</th>
                <th className="py-2 text-cyan-950 font-semibold text-center">
                  Mødetid
                </th>
                <th className="py-2 text-cyan-950 font-semibold text-center">
                  Sluttid
                </th>
              </tr>
            </thead>
            <tbody className="flex flex-col gap-2 md:table-row-group">
              {sessions.map((s) => (
                <tr
                  key={s.id}
                  className="flex flex-col md:table-row border-b border-cyan-950 hover:bg-cyan-50 transition p-2 md:p-0 rounded-lg md:rounded-none"
                >
                  <td className="md:table-cell py-1 text-black font-medium">
                    <span className="md:hidden font-semibold">Dato: </span>
                    {formatDate(s.starts_at)}
                  </td>
                  <td className="md:table-cell py-1">
                    <span className="md:hidden font-semibold">Fag: </span>
                    {s.title}
                  </td>
                  <td className="md:table-cell py-1">
                    <span className="md:hidden font-semibold">Underviser: </span>
                    {s.teacher_name}
                  </td>
                  <td className="md:table-cell py-1">
                    <span className="md:hidden font-semibold">Lokale: </span>
                    {s.location}
                  </td>
                  <td className="md:table-cell py-1 text-center text-black">
                    <span className="md:hidden font-semibold">Mødetid: </span>
                    {formatTime(s.starts_at)}
                  </td>
                  <td className="md:table-cell py-1 text-center text-black">
                    <span className="md:hidden font-semibold">Sluttid: </span>
                    {formatTime(s.ends_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
