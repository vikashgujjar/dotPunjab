import type { Metadata } from "next";
import { policyPages } from "@/data/pages";
import { PolicyView } from "@/components/layout/PolicyView";

const page = policyPages.corrections;

export const metadata: Metadata = {
  title: page.title,
  description: page.intro,
  alternates: { canonical: "/corrections" },
};

export default function Page() {
  return <PolicyView page={page} path="/corrections" />;
}
