import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { pages } from "@/content/pages";

export const metadata: Metadata = { title: "Terms", robots: { index: false } };

export default function TermsPage() {
  return <LegalPage title="Terms" {...pages.terms} />;
}
