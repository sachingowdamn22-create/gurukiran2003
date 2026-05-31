import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flame & Feast — Premium Barbeque Restaurant" },
      { name: "description", content: "Book tables, order food, and experience premium barbeque dining at Flame & Feast." },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace("/app/index.html");
  }, []);
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", color: "#f5c542", fontFamily: "system-ui" }}>
      Loading Flame &amp; Feast…
    </div>
  );
}
