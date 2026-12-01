// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { BriefPage } from "@/terminal/BriefPage";

export const metadata: Metadata = {
  title: "Today's brief · BhaavScope",
  description: "The pre-market brief: today's sealed plan ideas, open trades and their actions, results for your stocks, F&O ban-list changes and data health.",
};

export default function Brief() {
  return <BriefPage />;
}
