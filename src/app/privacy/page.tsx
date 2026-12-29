import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { pages } from "@/content/pages";

export const metadata: Metadata = { title: "Privacy", robots: { index: false } };

export default function PrivacyPage() {
  return <LegalPage title="Privacy" {...pages.privacy} />;
}
