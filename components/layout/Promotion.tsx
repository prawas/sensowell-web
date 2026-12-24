// A thin bar at the very top of the site, used to announce a deal or news.
// It doesn't need to remember anything, so (unlike the Navbar) it does NOT need "use client".

import Link from "next/link";

export function Promotion() {
  return (
    <div className="bg-brand-600 px-4 py-2 text-center text-sm text-white">
      Black Friday Sale : 30% off supreme wash topper {" "}
      <Link href="mailto:info@sensowell.com" className="font-semibold underline">
        Get yours 
      </Link>
    </div>
  );
}