import type { Metadata } from "next";
import ServiceHonors from "../ServiceHonors";
import "../home.css";

export const metadata: Metadata = {
  title: "Service & Honors · Qizhe Li",
  description: "Qizhe Li’s academic reviewing service, honors, and awards.",
};

export default function Page() {
  return (
    <main>
      <ServiceHonors standalone />
      <footer><span>© 2026 Qizhe Li</span><a href="/">Back to homepage</a></footer>
    </main>
  );
}
