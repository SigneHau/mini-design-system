// app/layout.tsx
import NavBar from "@/components/NavBar";
import "./globals.css";

export const metadata = {
  title: "Next Routing Workshop",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <NavBar />

        <main className="flex-1 px-6 py-4">
          {children}
        </main>

        <footer className="bg-neutral-100 text-center text-sm py-3 text-slate-500">
          © {new Date().getFullYear()} Session Planner · All rights reserved
        </footer>
      </body>
    </html>
  );
}
