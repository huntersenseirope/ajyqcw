// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next";
import { TradingPage } from "@/terminal/TradingPage";

export const metadata: Metadata = {
  title: "Trading · BhaavScope",
  description: "Short term: today's plan, intraday Flow, setups, positions, ideas, journal and the evidence.",
};

export default function Trading() {
  return <TradingPage />;
}
