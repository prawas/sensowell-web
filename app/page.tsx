import { Hero } from "@/components/sections/Hero";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    // White background shows around the rounded sections while scrolling.
    <div className="bg-white">
      <Hero />
      <FinalCta />
    </div>
  );
}
