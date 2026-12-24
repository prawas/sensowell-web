import { Hero } from "@/components/sections/Hero";
import { BodySensing } from "@/components/sections/BodySensing";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { InsideTopper } from "@/components/sections/InsideTopper";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { showReviews } from "@/lib/reviews";
import { UsersSection } from "@/components/sections/UsersSection";
import { DemoSection } from "@/components/sections/DemoSection";

export default function Home() {
  return (
    // White background shows around the rounded sections while scrolling.
    <div className="bg-white">
      <Hero />
      <BodySensing />
      <HowItWorks />
      <InsideTopper />
      {showReviews && <ReviewsSection />}
      <UsersSection />
      <DemoSection />
    </div>
  );
}
