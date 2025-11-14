"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function Dashboard({ sessions }) {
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
      <Card className="w-full border-primary border-border bg-card text-foreground rounded-xl shadow-sm">
        <CardHeader>
          <CardTitle>Ingen sessioner fundet</CardTitle>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
      {sessions.map((s) => (
        <Card
          key={s.id}
          className="border border-border bg-card text-foreground rounded-2xl shadow-sm hover:bg-accent/20 transition-all"
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-amber-700">
              {s.title || "Ukendt fag"}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {formatDate(s.starts_at)}
            </p>
          </CardHeader>

          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-muted-foreground">Underviser:</span>
              <span className="text-foreground">{s.teacher_name || "-"}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="font-medium text-muted-foreground">Lokale:</span>  
              <span className="text-foreground">{s.location || "-"}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="font-medium text-muted-foreground">Mødetid:</span>
              <span className="text-foreground">{formatTime(s.starts_at)}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="font-medium text-muted-foreground">Sluttid:</span>
              <span className="text-foreground">{formatTime(s.ends_at)}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
