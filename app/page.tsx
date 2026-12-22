import { Hero } from "@/components/sections/Hero";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    // Night background shows around the rounded sections while scrolling.
    <div className="bg-night">
      <Hero />
      <FinalCta />
    </div>
  );
}
