import type { Metadata } from "next";
import { RecruiterMode } from "@/components/recruiter/RecruiterMode";

export const metadata: Metadata = {
  title: "Recruiter Mode & Résumé",
  description:
    "Fast, scannable engineering résumé and evaluation dossier for Dharun Thandesh.",
};

export default function RecruiterPage() {
  return <RecruiterMode />;
}
