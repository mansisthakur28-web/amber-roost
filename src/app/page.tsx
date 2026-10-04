import React from "react";
import { Hero } from "@/components/home/Hero";
import { QuickInfoBar } from "@/components/home/QuickInfoBar";
import { BrandStory } from "@/components/home/BrandStory";
import { SignatureItems } from "@/components/home/SignatureItems";
import { AtmosphereSection } from "@/components/home/AtmosphereSection";
import { WhyPeopleCome } from "@/components/home/WhyPeopleCome";
import { CustomerNote } from "@/components/home/CustomerNote";
import { InstagramGrid } from "@/components/home/InstagramGrid";
import { LocationSection } from "@/components/home/LocationSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <QuickInfoBar />
      <BrandStory />
      <SignatureItems />
      <AtmosphereSection />
      <WhyPeopleCome />
      <CustomerNote />
      <InstagramGrid />
      <LocationSection />
      <FinalCTA />
    </div>
  );
}
