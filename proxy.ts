import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Countries where German is the main language. Switzerland also speaks French and Italian,
// but German is the largest, so the site starts in German there.
const germanCountries = new Set(["DE", "AT", "CH", "LI"]);

// Runs on the server before a page is sent. It only picks a starting language.
// The visitor can still change the language with the flag in the navbar.
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  // A cookie is a small note the browser keeps. If one is already there, the visitor
  // (or an earlier visit) already chose, so we leave it alone.
  if (request.cookies.has("sw-lang")) return response;

  // Vercel adds this header with the visitor's country, like "NL" or "DE".
  const country = request.headers.get("x-vercel-ip-country");
  let language = "en";
  if (country === "NL") language = "nl";
  else if (country && germanCountries.has(country)) language = "de";
  else if (!country) {
    // Locally there is no country. Then we use the language of the browser instead.
    const browser = request.headers.get("accept-language")?.toLowerCase() ?? "";
    if (browser.startsWith("nl")) language = "nl";
    else if (browser.startsWith("de")) language = "de";
  }

  response.cookies.set("sw-lang", language, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return response;
}

export const config = {
  // Skip pictures, videos and Next's own files. Those don't need a language.
  matcher: ["/((?!_next/static|_next/image|images/|videos/|favicon.ico).*)"],
};
