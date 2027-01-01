import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { InstitutionHeader } from "@/components/institution-header";

export const metadata: Metadata = {
  title: "MAPP Portal is Closed",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <InstitutionHeader />
      <main id="main-content" className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-md rounded-xl border bg-card p-8 text-center shadow-sm">
          <div
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-foreground"
            aria-hidden="true"
          >
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">MAPP Portal is Closed</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            The Minor and Major Project Allocation Portal is currently closed and temporarily unavailable.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Please check back later or contact the Department of Computing Technologies for further updates.
          </p>
        </div>
      </main>
    </div>
  );
}
