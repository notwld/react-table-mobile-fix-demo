import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { UsersTableAfter } from "@/components/UsersTableAfter";

export const metadata: Metadata = { title: "After | Mobile table fix demo" };

export default function AfterPage() {
  return <PageShell version="after"><UsersTableAfter /></PageShell>;
}
