import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { UsersTableBefore } from "@/components/UsersTableBefore";

export const metadata: Metadata = { title: "Before | Mobile table fix demo" };

export default function BeforePage() {
  return <PageShell version="before"><UsersTableBefore /></PageShell>;
}
