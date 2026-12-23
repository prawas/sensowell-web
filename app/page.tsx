import { Hero } from "@/components/sections/Hero";
import { BodySensing } from "@/components/sections/BodySensing";
import { DemoSection } from "@/components/sections/DemoSection";

export default function Home() {
  return (
    // White background shows around the rounded sections while scrolling.
    <div className="bg-white">
      <Hero />
      <BodySensing />
      <DemoSection />
    </div>
  );
}
