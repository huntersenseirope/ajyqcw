// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react";
import { Terminal } from "@/terminal/Terminal";

// Every page of the app (#191: Chart, Portfolio, Trading) shares one shell: the top bar,
// ⌘K, the alert watchers and the charts, which stay mounted across pages.
export default function AppLayout({ children }: { children: ReactNode }) {
  return <Terminal>{children}</Terminal>;
}
