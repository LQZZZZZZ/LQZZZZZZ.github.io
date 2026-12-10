import type { Metadata } from "next";
import EducationExperience from "../EducationExperience";
import "../home.css";

export const metadata: Metadata = {
  title: "Education & Experience · Qizhe Li",
  description: "Qizhe Li’s education, joint Ph.D. training, and professional experience.",
};

export default function Page() {
  return (
    <main>
      <EducationExperience standalone />
      <footer><span>© 2026 Qizhe Li</span><a href="/">Back to homepage</a></footer>
    </main>
  );
}
